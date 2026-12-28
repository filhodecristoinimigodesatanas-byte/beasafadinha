import { createFileRoute } from "@tanstack/react-router";

import { EventName, verifyWebhook, type PaddleEnv } from "@/lib/paddle.server";

type WebhookPayload = {
  id?: string;
  status?: string;
  currentBillingPeriod?: { startsAt?: string; endsAt?: string } | null;
  scheduledChange?: { action?: string } | null;
  customData?: Record<string, unknown> | null;
  items?: Array<{ price?: { importMeta?: { externalId?: string } | null } | null } | null>;
};

function readCustomString(payload: WebhookPayload, key: string): string {
  const value = payload.customData?.[key];
  return typeof value === "string" ? value.trim() : "";
}

function readEmail(payload: WebhookPayload): string {
  return readCustomString(payload, "email").toLowerCase();
}

function readPriceId(payload: WebhookPayload): string {
  return payload.items?.[0]?.price?.importMeta?.externalId ?? "";
}

async function recordPurchase(payload: WebhookPayload, env: PaddleEnv) {
  const transactionId = payload.id ?? "";
  const token = readCustomString(payload, "token");

  if (!transactionId || !token) {
    console.warn("Purchase skipped: missing transaction id or access token");
    return;
  }

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  await supabaseAdmin.from("purchases").upsert(
    {
      access_token: token,
      email: readEmail(payload),
      paddle_transaction_id: transactionId,
      price_id: readPriceId(payload),
      environment: env,
      status: "completed",
    },
    { onConflict: "paddle_transaction_id" },
  );
}

async function recordSubscription(payload: WebhookPayload, env: PaddleEnv) {
  const subscriptionId = payload.id ?? "";
  const token = readCustomString(payload, "token");

  if (!subscriptionId || !token) {
    console.warn("Subscription skipped: missing subscription id or access token");
    return;
  }

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  await supabaseAdmin.from("subscriptions").upsert(
    {
      access_token: token,
      email: readEmail(payload),
      paddle_subscription_id: subscriptionId,
      price_id: readPriceId(payload),
      status: payload.status ?? "active",
      current_period_start: payload.currentBillingPeriod?.startsAt ?? null,
      current_period_end: payload.currentBillingPeriod?.endsAt ?? null,
      cancel_at_period_end: payload.scheduledChange?.action === "cancel",
      environment: env,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "paddle_subscription_id" },
  );
}

async function recordCancellation(payload: WebhookPayload, env: PaddleEnv) {
  const subscriptionId = payload.id ?? "";
  if (!subscriptionId) return;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  await supabaseAdmin
    .from("subscriptions")
    .update({ status: "canceled", updated_at: new Date().toISOString() })
    .eq("paddle_subscription_id", subscriptionId)
    .eq("environment", env);
}

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const url = new URL(request.url);
        const env = (url.searchParams.get("env") || "sandbox") as PaddleEnv;

        try {
          const event = await verifyWebhook(request, env);

          switch (event.eventType) {
            case EventName.TransactionCompleted:
              await recordPurchase(event.data as WebhookPayload, env);
              break;
            case EventName.SubscriptionCreated:
            case EventName.SubscriptionUpdated:
              await recordSubscription(event.data as WebhookPayload, env);
              break;
            case EventName.SubscriptionCanceled:
              await recordCancellation(event.data as WebhookPayload, env);
              break;
            default:
              console.log("Unhandled event:", event.eventType);
          }

          return Response.json({ received: true });
        } catch (error) {
          console.error("Webhook error:", error);
          return new Response("Webhook error", { status: 400 });
        }
      },
    },
  },
});
