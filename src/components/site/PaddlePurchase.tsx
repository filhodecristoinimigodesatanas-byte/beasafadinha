import { useState } from "react";
import { CreditCard, Repeat } from "lucide-react";

import { usePaddleCheckout } from "@/hooks/usePaddleCheckout";
import { getAccessToken } from "@/lib/access";
import { site } from "@/lib/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function PaddlePurchase() {
  const { openCheckout, loading, error } = usePaddleCheckout();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const start = (priceId: string) => {
    const trimmed = email.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setEmailError("Escreva um e-mail válido para receber as fotografias.");
      return;
    }

    setEmailError("");
    void openCheckout({
      priceId,
      quantity: 1,
      successUrl: `${window.location.origin}/checkout/success`,
      customerEmail: trimmed,
      accessToken: getAccessToken(),
    });
  };

  return (
    <div>
      <label
        htmlFor="purchase-email"
        className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
      >
        Seu e-mail
      </label>
      <input
        id="purchase-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="voce@exemplo.com"
        autoComplete="email"
        aria-invalid={emailError ? true : undefined}
        className="mt-2 min-h-12 w-full border border-border bg-background/70 px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
      {emailError ? (
        <p className="mt-2 text-xs text-destructive" role="alert">
          {emailError}
        </p>
      ) : null}

      <button
        type="button"
        data-testid="paddle-checkout-button"
        aria-busy={loading}
        disabled={loading}
        onClick={() => start(site.priceId)}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <CreditCard className="size-4" aria-hidden="true" />
        {loading ? "Abrindo pagamento..." : `Comprar agora · ${site.price.label}`}
      </button>

      <button
        type="button"
        data-testid="paddle-subscribe-button"
        aria-busy={loading}
        disabled={loading}
        onClick={() => start(site.subscription.priceId)}
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-primary/45 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Repeat className="size-4" aria-hidden="true" />
        Assinar · {site.subscription.label} {site.subscription.interval}
      </button>

      {error ? (
        <p className="mt-3 border border-destructive/40 bg-destructive/10 p-3 text-sm text-foreground" role="alert">
          {error}
        </p>
      ) : null}
      <p className="mt-3 text-center text-xs text-muted-foreground">Uma janela de pagamento será aberta.</p>
    </div>
  );
}
