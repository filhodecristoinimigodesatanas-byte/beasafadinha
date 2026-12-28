import { describe, expect, it } from "vitest";

import { site } from "@/lib/site";

describe("Preço das fotografias florais", () => {
  it("cobra R$ 50,00 em reais", () => {
    expect(site.price.value).toBe("50.00");
    expect(site.price.currency).toBe("BRL");
    expect(site.price.label).toBe("R$ 50,00");
  });
});
