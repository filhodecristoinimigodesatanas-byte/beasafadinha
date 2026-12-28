import { describe, expect, it } from "vitest";

import { getNextMonthlyAccess, isApprovedMercadoPagoPayment } from "@/lib/mercadopago-rules";

describe("Confirmação de pagamento do Mercado Pago", () => {
  const order = { amount: 50, currency: "BRL" };

  it("aceita um pagamento aprovado com o mesmo valor e moeda", () => {
    expect(
      isApprovedMercadoPagoPayment(
        { status: "approved", currency_id: "BRL", transaction_amount: 50 },
        order,
      ),
    ).toBe(true);
  });

  it("não aceita valor diferente do pedido", () => {
    expect(
      isApprovedMercadoPagoPayment(
        { status: "approved", currency_id: "BRL", transaction_amount: 29 },
        order,
      ),
    ).toBe(false);
  });

  it("não aceita pagamento pendente", () => {
    expect(
      isApprovedMercadoPagoPayment(
        { status: "pending", currency_id: "BRL", transaction_amount: 50 },
        order,
      ),
    ).toBe(false);
  });
});

describe("Renovação manual do acesso mensal", () => {
  it("libera um mês a partir do pagamento quando não há acesso anterior", () => {
    expect(getNextMonthlyAccess(null, new Date("2026-12-28T12:00:00Z"))).toBe("2027-01-28T12:00:00.000Z");
  });

  it("soma um mês ao período já pago quando a renovação é antecipada", () => {
    expect(
      getNextMonthlyAccess("2027-01-15T12:00:00Z", new Date("2026-12-28T12:00:00Z")),
    ).toBe("2027-02-15T12:00:00.000Z");
  });
});
