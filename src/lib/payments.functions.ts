import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { hasActiveAccess } from "@/lib/access-rules";

export const createMercadoPagoCheckout = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        kind: z.enum(["purchase", "subscription"]),
        email: z.string().email(),
        token: z.string().min(1),
        origin: z.string().min(1),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { createMercadoPagoOrder } = await import("@/lib/mercadopago-orders.server");

    try {
      return await createMercadoPagoOrder(data);
    } catch (error) {
      console.error(error);
      throw new Error("Não foi possível abrir o Mercado Pago. Tente novamente.");
    }
  });

export type MercadoPagoConfirmation = {
  confirmed: boolean;
  accessUntil: string | null;
  orderType: "purchase" | "subscription" | null;
};

export const confirmMercadoPagoOrder = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ orderId: z.string().min(1), token: z.string().min(1) }).parse(data),
  )
  .handler(async ({ data }): Promise<MercadoPagoConfirmation> => {
    const { confirmMercadoPagoOrder: confirmOrder } = await import("@/lib/mercadopago-orders.server");

    try {
      return await confirmOrder(data.orderId, data.token);
    } catch (error) {
      console.error(error);
      return { confirmed: false, accessUntil: null, orderType: null };
    }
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
      .eq("status", "completed")
      .limit(1);

    const { data: subscriptions } = await supabaseAdmin
      .from("subscriptions")
      .select("id, current_period_end")
      .eq("access_token", data.token)
      .in("status", ["active", "trialing"]);

    const { data: mercadoPagoPurchases } = await supabaseAdmin
      .from("mercado_pago_orders")
      .select("id")
      .eq("access_token", data.token)
      .eq("status", "paid")
      .eq("order_type", "purchase")
      .limit(1);

    const { data: mercadoPagoMonthlyOrders } = await supabaseAdmin
      .from("mercado_pago_orders")
      .select("id, access_until")
      .eq("access_token", data.token)
      .eq("status", "paid")
      .eq("order_type", "subscription")
      .gt("access_until", new Date().toISOString())
      .order("access_until", { ascending: false })
      .limit(1);

    const mercadoPagoSubscriptions = (mercadoPagoMonthlyOrders ?? []).flatMap((order) =>
      order.access_until
        ? [{ id: order.id, current_period_end: order.access_until }]
        : [],
    );

    const hasAccess = hasActiveAccess(
      [...(purchases ?? []), ...(mercadoPagoPurchases ?? [])],
      [...(subscriptions ?? []), ...mercadoPagoSubscriptions],
    );

    if (!hasAccess) {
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
