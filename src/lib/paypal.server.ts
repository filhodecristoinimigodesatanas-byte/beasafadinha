/*
 * Chamadas ao PayPal feitas apenas no servidor, pelo gateway de conectores.
 * As chaves privadas nunca chegam ao navegador.
 */

import { site } from "./site";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/paypal";

async function paypal(path: string, init: RequestInit = {}): Promise<unknown> {
  const lovableApiKey = process.env["LOVABLE_API_KEY"];
  const paypalApiKey = process.env["PAYPAL_API_KEY"];

  if (!lovableApiKey || !paypalApiKey) {
    throw new Error("A conexão com o PayPal ainda não está disponível.");
  }

  const response = await fetch(`${GATEWAY_URL}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${lovableApiKey}`,
      "X-Connection-Api-Key": paypalApiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(init.headers ?? {}),
    },
  });

  if (!response.ok) {
    const body = await response.text();
    console.error(`PayPal ${response.status}: ${body}`);
    throw new Error("O PayPal não conseguiu concluir esta etapa agora.");
  }

  return response.json();
}

function readString(value: unknown, key: string): string | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }

  const field = (value as Record<string, unknown>)[key];
  return typeof field === "string" ? field : null;
}

function readFirstCaptureId(value: unknown): string | null {
  const units = readString(value, "purchase_units");
  void units;

  if (typeof value !== "object" || value === null) {
    return null;
  }

  const purchaseUnits = (value as Record<string, unknown>)["purchase_units"];
  if (!Array.isArray(purchaseUnits)) {
    return null;
  }

  const firstUnit = purchaseUnits[0];
  if (typeof firstUnit !== "object" || firstUnit === null) {
    return null;
  }

  const payments = (firstUnit as Record<string, unknown>)["payments"];
  if (typeof payments !== "object" || payments === null) {
    return null;
  }

  const captures = (payments as Record<string, unknown>)["captures"];
  if (!Array.isArray(captures)) {
    return null;
  }

  return readString(captures[0], "id");
}

/** Cria um pedido de pagamento no valor do pacote de fotografias. */
export async function createPaypalOrder(): Promise<string> {
  const order = await paypal("/v2/checkout/orders", {
    method: "POST",
    headers: { "PayPal-Request-Id": crypto.randomUUID() },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: site.price.currency,
            value: site.price.value,
          },
        },
      ],
    }),
  });

  const orderId = readString(order, "id");
  if (!orderId) {
    throw new Error("O PayPal não devolveu o pedido.");
  }

  return orderId;
}

/** Confirma o pagamento de um pedido já aprovado pelo comprador. */
export async function capturePaypalOrder(orderId: string): Promise<{ status: string; captureId: string | null }> {
  const captured = await paypal(`/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: "POST",
    headers: { "PayPal-Request-Id": crypto.randomUUID() },
  });

  return {
    status: readString(captured, "status") ?? "UNKNOWN",
    captureId: readFirstCaptureId(captured),
  };
}
