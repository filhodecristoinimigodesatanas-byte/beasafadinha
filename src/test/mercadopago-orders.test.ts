import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const chain = {
    insert: vi.fn(),
    update: vi.fn(),
    select: vi.fn(),
    eq: vi.fn(),
    maybeSingle: vi.fn(),
    single: vi.fn(),
  };
  return { chain, from: vi.fn(), rpc: vi.fn(), provider: vi.fn() };
});

vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: { from: mocks.from, rpc: mocks.rpc },
}));
vi.mock("@/lib/mercadopago.server", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/mercadopago.server")>();
  return { ...actual, mercadoPago: mocks.provider };
});

import { confirmMercadoPagoPayment, createMercadoPagoOrder } from "@/lib/mercadopago-orders.server";

const orderId = "bb567a57-99e8-4a33-8319-6d6a76a8b201";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.from.mockReturnValue(mocks.chain);
  mocks.chain.insert.mockReturnValue(mocks.chain);
  mocks.chain.update.mockReturnValue(mocks.chain);
  mocks.chain.select.mockReturnValue(mocks.chain);
  mocks.chain.eq.mockReturnValue(mocks.chain);
  mocks.chain.single.mockResolvedValue({ data: { id: orderId }, error: null });
  mocks.chain.maybeSingle.mockResolvedValue({
    data: { id: orderId, amount: 50, currency: "BRL", status: "pending", mp_payment_id: null, order_type: "purchase" },
    error: null,
  });
  mocks.rpc.mockResolvedValue({ data: true, error: null });
});

describe("Pedidos do Mercado Pago", () => {
  it.each([
    ["purchase", 50],
    ["subscription", 29],
  ] as const)("mantém o valor do pedido %s", async (kind, amount) => {
    mocks.provider.mockResolvedValue({ id: "preference-1", init_point: "https://www.mercadopago.com.br/checkout/test" });
    await createMercadoPagoOrder({ kind, email: "buyer@example.com", token: "test-token", origin: "http://localhost:8080" });
    expect(mocks.chain.insert).toHaveBeenCalledWith(expect.objectContaining({ amount, currency: "BRL", order_type: kind }));
    expect(mocks.provider).toHaveBeenCalledWith("checkout/preferences", expect.objectContaining({
      idempotencyKey: `order-${orderId}-1`,
      body: expect.objectContaining({
        items: [expect.objectContaining({ unit_price: amount, currency_id: "BRL", quantity: 1 })],
        external_reference: orderId,
        back_urls: expect.objectContaining({ success: `https://pixel-perfect-playback-8748.lovable.app/checkout/success?order=${orderId}` }),
      }),
    }));
  });

  it("só confirma acesso após o provedor aprovar valor e moeda", async () => {
    mocks.provider.mockResolvedValue({ id: 1234, external_reference: orderId, status: "approved", transaction_amount: 50, currency_id: "BRL" });
    expect(await confirmMercadoPagoPayment("1234")).toBe(true);
    expect(mocks.rpc).toHaveBeenCalledWith("confirm_mercado_pago_access", {
      p_order_id: orderId, p_payment_id: "1234", p_amount: 50, p_currency: "BRL",
    });
  });

  it("não concede acesso com valor incorreto", async () => {
    mocks.provider.mockResolvedValue({ id: 1234, external_reference: orderId, status: "approved", transaction_amount: 29, currency_id: "BRL" });
    expect(await confirmMercadoPagoPayment("1234")).toBe(false);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("não revoga uma compra por estorno de outra tentativa", async () => {
    mocks.provider.mockResolvedValue({ id: 1234, external_reference: orderId, status: "refunded" });
    expect(await confirmMercadoPagoPayment("1234")).toBe(false);
    expect(mocks.chain.update).not.toHaveBeenCalled();
  });
});
