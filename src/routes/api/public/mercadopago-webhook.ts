import { createFileRoute } from "@tanstack/react-router";
import { isValidMercadoPagoWebhookSignature } from "@/lib/mercadopago-webhook-signature.server";

export const Route = createFileRoute("/api/public/mercadopago-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const url = new URL(request.url);
        let payload: { type?: string; action?: string; data?: { id?: string | number } } = {};

        try {
          payload = await request.json();
        } catch {
          // Mercado Pago may also provide the notification data in query parameters.
        }

        const type =
          url.searchParams.get("type") ??
          url.searchParams.get("topic") ??
          payload.type ??
          (payload.action?.startsWith("payment.") ? "payment" : null);

        // Acknowledge unrelated notification types without processing them.
        if (type !== "payment") {
          return Response.json({ received: true });
        }

        const paymentId =
          url.searchParams.get("data.id") ??
          url.searchParams.get("id") ??
          (payload.data?.id !== undefined ? String(payload.data.id) : "");

        if (!paymentId || !/^\\d+$/.test(paymentId)) {
          return new Response("Invalid payment notification", { status: 400 });
        }

        const isValidSignature = isValidMercadoPagoWebhookSignature({
          dataId: paymentId,
          requestId: request.headers.get("x-request-id") ?? "",
          signatureHeader: request.headers.get("x-signature"),
          secret: process.env["MERCADOPAGO_WEBHOOK_SECRET"],
        });

        if (!isValidSignature) {
          // Fail closed: never query or confirm a payment from an unauthenticated notification.
          return new Response("Invalid webhook signature", { status: 401 });
        }

        try {
          const { confirmMercadoPagoPayment } = await import("@/lib/mercadopago-orders.server");
          await confirmMercadoPagoPayment(paymentId);
          return Response.json({ received: true });
        } catch (error) {
          console.error("Mercado Pago webhook error:", error);
          return new Response("Mercado Pago webhook error", { status: 500 });
        }
      },
    },
  },
});
