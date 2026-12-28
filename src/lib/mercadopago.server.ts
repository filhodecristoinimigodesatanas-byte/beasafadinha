const GATEWAY_URL = "https://connector-gateway.lovable.dev/mercadopago";

export class MercadoPagoError extends Error {
  status: number;

  constructor(status: number, body: string) {
    super(`Mercado Pago request failed [${status}]: ${body}`);
    this.name = "MercadoPagoError";
    this.status = status;
  }
}

type MercadoPagoRequest = {
  method?: "GET" | "POST" | "PUT";
  body?: unknown;
  idempotencyKey?: string;
};

export async function mercadoPago<T>(path: string, init: MercadoPagoRequest = {}): Promise<T> {
  const apiKey = process.env["LOVABLE_API_KEY"];
  const connectionKey = process.env["MERCADOPAGO_CONNECTION_KEY"];

  if (!apiKey || !connectionKey) {
    throw new Error("Mercado Pago is not configured");
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    "X-Connection-Api-Key": connectionKey,
    "Content-Type": "application/json",
  };

  if (init.idempotencyKey) {
    headers["X-Idempotency-Key"] = init.idempotencyKey;
  }

  const response = await fetch(`${GATEWAY_URL}/${path.replace(/^\/+/, "")}`, {
    method: init.method ?? "GET",
    headers,
    ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`Mercado Pago request failed [${response.status}]: ${errorBody}`);
    throw new MercadoPagoError(response.status, errorBody);
  }

  return (await response.json()) as T;
}
