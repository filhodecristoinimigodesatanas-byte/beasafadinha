import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { getMercadoPagoBackOrigin, getMercadoPagoNotificationUrl } from "@/lib/mercadopago-config";
import { getNextMonthlyAccess, isApprovedMercadoPagoPayment } from "@/lib/mercadopago-rules";
import { MercadoPagoError, mercadoPago } from "@/lib/mercadopago.server";
import { site } from "@/lib/site";

export type MercadoPagoCheckoutKind = "purchase" | "subscription";

type MercadoPagoPreference = {
  id?: string;
  init_point?: string;
};

type MercadoPagoPayment = {
  id?: number | string;
  status?: string;
  external_reference?: string;
  currency_id?: string;
  transaction_amount?: number;
  transaction_details?: { total_paid_amount?: number } | null;
};

type MercadoPagoPaymentSearch = {
  results?: MercadoPagoPayment[];
};

export type MercadoPagoOrderConfirmation = {
  confirmed: boolean;
  accessUntil: string | null;
  orderType: MercadoPagoCheckoutKind | null;
};

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function getProduct(kind: MercadoPagoCheckoutKind) {
  if (kind === "subscription") {
    return {
      priceId: site.subscription.priceId,
      title: "Acesso mensal às fotografias florais",
      amount: Number(site.subscription.value),
      currency: site.subscription.currency,
    };
  }

  return {
    priceId: site.priceId,
    title: "Pacote de fotografias florais",
    amount: Number(site.price.value),
    currency: site.price.currency,
  };
}

export async function createMercadoPagoOrder(input: {
  kind: MercadoPagoCheckoutKind;
  email: string;
  token: string;
  origin: string;
}): Promise<{ orderId: string; checkoutUrl: string }> {
  const product = getProduct(input.kind);
  const { data: order, error } = await supabaseAdmin
    .from("mercado_pago_orders")
    .insert({
      access_token: input.token,
      email: input.email,
      price_id: product.priceId,
      amount: product.amount,
      currency: product.currency,
      order_type: input.kind,
      status: "pending",
    })
    .select("id")
    .single();

  if (error || !order) {
    console.error("Mercado Pago order insert failed:", error);
    throw new Error("Não foi possível criar o pedido.");
  }

  try {
    const backOrigin = getMercadoPagoBackOrigin(input.origin);
    const successUrl = `${backOrigin}/checkout/success?order=${order.id}`;
    const preference = await mercadoPago<MercadoPagoPreference>("checkout/preferences", {
      method: "POST",
      idempotencyKey: `order-${order.id}-1`,
      body: {
        items: [
          {
            title: product.title,
            quantity: 1,
            unit_price: product.amount,
            currency_id: product.currency,
          },
        ],
        external_reference: order.id,
        notification_url: getMercadoPagoNotificationUrl(import.meta.env.DEV),
        back_urls: {
          success: successUrl,
          pending: successUrl,
          failure: `${backOrigin}/fotos`,
        },
        auto_return: "approved",
        payer: { email: input.email },
      },
    });

    if (!preference.init_point) {
      throw new Error("Mercado Pago did not return a checkout URL");
    }

    const { error: updateError } = await supabaseAdmin
      .from("mercado_pago_orders")
      .update({ preference_id: preference.id ?? null, updated_at: new Date().toISOString() })
      .eq("id", order.id);

    if (updateError) {
      throw updateError;
    }

    return { orderId: order.id, checkoutUrl: preference.init_point };
  } catch (checkoutError) {
    await supabaseAdmin
      .from("mercado_pago_orders")
      .update({ status: "failed", updated_at: new Date().toISOString() })
      .eq("id", order.id)
      .eq("status", "pending");
    throw checkoutError;
  }
}

export async function confirmMercadoPagoPayment(paymentId: string): Promise<boolean> {
  let payment: MercadoPagoPayment;

  try {
    payment = await mercadoPago<MercadoPagoPayment>(`v1/payments/${encodeURIComponent(paymentId)}`);
  } catch (error) {
    if (error instanceof MercadoPagoError && error.status === 404) {
      return false;
    }
    throw error;
  }

  const orderId = payment.external_reference ?? "";
  if (!UUID_PATTERN.test(orderId)) {
    return false;
  }

  const { data: order, error } = await supabaseAdmin
    .from("mercado_pago_orders")
    .select("id, access_token, amount, currency, status, mp_payment_id, order_type")
    .eq("id", orderId)
    .maybeSingle();

  if (error) {
    throw error;
  }
  if (!order) {
    return false;
  }

  const providerPaymentId = String(payment.id ?? paymentId);

  if (payment.status === "refunded" || payment.status === "charged_back") {
    if (order.mp_payment_id === providerPaymentId) {
      const { error: revokeError } = await supabaseAdmin
        .from("mercado_pago_orders")
        .update({ status: payment.status, updated_at: new Date().toISOString() })
        .eq("id", order.id)
        .eq("mp_payment_id", providerPaymentId);

      if (revokeError) {
        throw revokeError;
      }
    }
    return false;
  }

  if (!isApprovedMercadoPagoPayment(payment, order)) {
    return false;
  }

  let accessUntil: string | null = null;
  if (order.order_type === "subscription") {
    const { data: previousOrders, error: previousError } = await supabaseAdmin
      .from("mercado_pago_orders")
      .select("access_until")
      .eq("access_token", order.access_token)
      .eq("order_type", "subscription")
      .eq("status", "paid")
      .order("access_until", { ascending: false })
      .limit(1);

    if (previousError) {
      throw previousError;
    }

    accessUntil = getNextMonthlyAccess(previousOrders?.[0]?.access_until ?? null);
  }

  const { data: updated, error: updateError } = await supabaseAdmin
    .from("mercado_pago_orders")
    .update({
      status: "paid",
      mp_payment_id: providerPaymentId,
      access_until: accessUntil,
      updated_at: new Date().toISOString(),
    })
    .eq("id", order.id)
    .eq("status", "pending")
    .select("id");

  if (updateError) {
    throw updateError;
  }

  if (updated && updated.length > 0) {
    return true;
  }

  return order.status === "paid" && order.mp_payment_id === providerPaymentId;
}

export async function confirmMercadoPagoOrder(
  orderId: string,
  token: string,
): Promise<MercadoPagoOrderConfirmation> {
  if (!UUID_PATTERN.test(orderId)) {
    return { confirmed: false, accessUntil: null, orderType: null };
  }

  const { data: order, error } = await supabaseAdmin
    .from("mercado_pago_orders")
    .select("id, status, order_type, access_until")
    .eq("id", orderId)
    .eq("access_token", token)
    .maybeSingle();

  if (error) {
    throw error;
  }
  if (!order) {
    return { confirmed: false, accessUntil: null, orderType: null };
  }

  const orderType: MercadoPagoCheckoutKind = order.order_type === "subscription" ? "subscription" : "purchase";
  if (order.status === "paid") {
    return { confirmed: true, accessUntil: order.access_until, orderType };
  }

  const search = await mercadoPago<MercadoPagoPaymentSearch>(
    `v1/payments/search?external_reference=${encodeURIComponent(orderId)}&sort=date_created&criteria=desc&limit=5`,
  );

  for (const result of search.results ?? []) {
    if (result.id === undefined) {
      continue;
    }

    if (await confirmMercadoPagoPayment(String(result.id))) {
      const { data: confirmedOrder } = await supabaseAdmin
        .from("mercado_pago_orders")
        .select("access_until")
        .eq("id", orderId)
        .single();

      return { confirmed: true, accessUntil: confirmedOrder?.access_until ?? null, orderType };
    }
  }

  return { confirmed: false, accessUntil: null, orderType };
}
