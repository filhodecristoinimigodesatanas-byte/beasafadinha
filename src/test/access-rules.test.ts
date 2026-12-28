import { describe, expect, it } from "vitest";

import { hasActiveAccess } from "@/lib/access-rules";

const NOW = new Date("2026-12-28T12:00:00Z");

describe("Acesso às fotografias depois do pagamento", () => {
  it("libera o pacote para quem pagou avulso", () => {
    expect(hasActiveAccess([{ id: "p1" }], [], NOW)).toBe(true);
  });

  it("libera o pacote para quem tem assinatura dentro do período pago", () => {
    expect(
      hasActiveAccess(
        [],
        [{ id: "s1", current_period_end: "2027-01-28T12:00:00Z" }],
        NOW,
      ),
    ).toBe(true);
  });

  it("negaa o pacote quando o período pago da assinatura já terminou", () => {
    expect(
      hasActiveAccess(
        [],
        [{ id: "s1", current_period_end: "2026-12-01T12:00:00Z" }],
        NOW,
      ),
    ).toBe(false);
  });

  it("negaa o pacote para quem não pagou nada", () => {
    expect(hasActiveAccess([], [], NOW)).toBe(false);
  });
});
