import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { hasActiveAccess } from "@/lib/access-rules";

export const resolvePaddlePrice = createServerFn({ method: "GET" })
  .inputValidator((data) =>
    z
      .object({
        priceId: z.string().min(1),
        environment: z.enum(["sandbox", "live"]),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { gatewayFetch } = await import("@/lib/paddle.server");
    const response = await gatewayFetch(
      data.environment,
      `/prices?external_id=${encodeURIComponent(data.priceId)}`,
    );

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Payments request failed [${response.status}]: ${errorBody}`);
      throw new Error(`Provider request failed [${response.status}]: ${errorBody}`);
    }

    const result = (await response.json()) as { data?: Array<{ id?: string }> };
    const priceId = result.data?.[0]?.id;
    if (!priceId) {
      throw new Error("Price not found");
    }

    return priceId;
  });

type PaddleTransaction = {
  id?: string;
  status?: string;
  subscription_id?: string | null;
  custom_data?: Record<string, unknown> | null;
  items?: Array<{ price?: { import_meta?: { external_id?: string } | null } | null } | null>;
};

function readCustomString(transaction: PaddleTransaction, key: string): string {
  const value = transaction.custom_data?.[key];
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Confirma no provedor que o pagamento foi concluído e guarda o acesso.
 * O código de acesso vem do navegador, mas só é aceito se o provedor confirmar
 * que o pagamento existe, está concluído e carries o mesmo código.
 */
export const confirmPaddlePayment = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        transactionId: z.string().min(1),
        token: z.string().min(1),
        environment: z.enum(["sandbox", "live"]),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { gatewayFetch } = await import("@/lib/paddle.server");
    const response = await gatewayFetch(data.environment, `/transactions/${encodeURIComponent(data.transactionId)}`);

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Payments request failed [${response.status}]: ${errorBody}`);
      throw new Error("Não foi possível confirmar o pagamento.");
    }

    const result = (await response.json()) as { data?: PaddleTransaction };
    const transaction = result.data;

    if (!transaction || transaction.status !== "completed") {
      throw new Error("O pagamento ainda não foi concluído.");
    }

    if (readCustomString(transaction, "token") !== data.token) {
      throw new Error("O código de acesso não confere com este pagamento.");
    }

    const email = readCustomString(transaction, "email").toLowerCase();
    const priceId = transaction.items?.[0]?.price?.import_meta?.external_id ?? "";
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    if (transaction.subscription_id) {
      await supabaseAdmin.from("subscriptions").upsert(
        {
          access_token: data.token,
          email,
          paddle_subscription_id: transaction.subscription_id,
          price_id: priceId,
          status: "active",
          environment: data.environment,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "paddle_subscription_id" },
      );
    } else {
      await supabaseAdmin.from("purchases").upsert(
        {
          access_token: data.token,
          email,
          paddle_transaction_id: transaction.id ?? data.transactionId,
          price_id: priceId,
          environment: data.environment,
          status: "completed",
        },
        { onConflict: "paddle_transaction_id" },
      );
    }

    return { confirmed: true };
  });

export type DownloadItem = { title: string; url: string };

/**
 * Devolve os links de download de quem já pagou.
 * Sem um código de acesso válido, nada é listado.
 */
export const getPhotoAccess = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: z.string().min(1) }).parse(data))
  .handler(async ({ data }): Promise<{ items: DownloadItem[] }> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: purchases } = await supabaseAdmin
      .from("purchases")
      .select("id")
      .eq("access_token", data.token)
      .limit(1);

    const { data: subscriptions } = await supabaseAdmin
      .from("subscriptions")
      .select("id, current_period_end")
      .eq("access_token", data.token)
      .in("status", ["active", "trialing"]);

    if (!hasActiveAccess(purchases ?? [], subscriptions ?? [])) {
      return { items: [] };
    }

    const { data: files } = await supabaseAdmin
      .from("photo_files")
      .select("bucket_id, file_path, title")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    const items = await Promise.all(
      (files ?? []).map(async (file) => {
        const { data: signed } = await supabaseAdmin.storage
          .from(file.bucket_id)
          .createSignedUrl(file.file_path, 300, { download: `${file.title}.png` });

        return { title: file.title, url: signed?.signedUrl ?? "" };
      }),
    );

    return { items: items.filter((item) => item.url !== "") };
  });
