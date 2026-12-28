import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CreditCard, Repeat } from "lucide-react";
import { useState } from "react";

import { getAccessToken } from "@/lib/access";
import { createMercadoPagoCheckout } from "@/lib/payments.functions";
import { site } from "@/lib/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function MercadoPagoPurchase() {
  const createCheckout = useServerFn(createMercadoPagoCheckout);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const checkout = useMutation({
    mutationFn: createCheckout,
    onSuccess: (result) => {
      window.location.assign(result.checkoutUrl);
    },
  });

  const start = (kind: "purchase" | "subscription") => {
    const trimmed = email.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setEmailError("Escreva um e-mail válido para receber as fotografias.");
      return;
    }

    setEmailError("");
    checkout.mutate({
      data: {
        kind,
        email: trimmed,
        token: getAccessToken(),
        origin: window.location.origin,
      },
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
        data-testid="mercadopago-checkout-button"
        aria-busy={checkout.isPending}
        disabled={checkout.isPending}
        onClick={() => start("purchase")}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <CreditCard className="size-4" aria-hidden="true" />
        {checkout.isPending ? "Abrindo Mercado Pago..." : `Comprar agora · ${site.price.label}`}
      </button>

      <button
        type="button"
        data-testid="mercadopago-subscribe-button"
        aria-busy={checkout.isPending}
        disabled={checkout.isPending}
        onClick={() => start("subscription")}
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-primary/45 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Repeat className="size-4" aria-hidden="true" />
        Renovar acesso · {site.subscription.label} {site.subscription.interval}
      </button>

      {checkout.isError ? (
        <p className="mt-3 border border-destructive/40 bg-destructive/10 p-3 text-sm text-foreground" role="alert">
          Não foi possível abrir o Mercado Pago. Tente novamente.
        </p>
      ) : null}
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Você será redirecionado ao Mercado Pago. A renovação mensal não tem cobrança automática.
      </p>
    </div>
  );
}
