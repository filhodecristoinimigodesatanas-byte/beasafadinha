import { describe, expect, it } from "vitest";

import { site } from "@/lib/site";

describe("Preço das fotografias", () => {
  it("cobra R$ 50,00 pelo pacote avulso", () => {
    expect(site.price.value).toBe("50.00");
    expect(site.price.currency).toBe("BRL");
    expect(site.price.label).toBe("R$ 50,00");
  });

  it("cobra R$ 29,00 por mês pela assinatura", () => {
    expect(site.subscription.value).toBe("29.00");
    expect(site.subscription.currency).toBe("BRL");
    expect(site.subscription.label).toBe("R$ 29,00");
    expect(site.subscription.interval).toBe("por mês");
  });
});
