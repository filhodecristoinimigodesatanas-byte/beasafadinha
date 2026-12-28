import { CreditCard } from "lucide-react";

import { usePaddleCheckout } from "@/hooks/usePaddleCheckout";
import { site } from "@/lib/site";

export function PaddlePurchase() {
  const { openCheckout, loading, error } = usePaddleCheckout();

  return (
    <div>
      <button
        type="button"
        data-testid="paddle-checkout-button"
        aria-busy={loading}
        disabled={loading}
        onClick={() => {
          void openCheckout({
            priceId: site.priceId,
            quantity: 1,
            successUrl: `${window.location.origin}/checkout/success`,
          });
        }}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <CreditCard className="size-4" aria-hidden="true" />
        {loading ? "Abrindo pagamento..." : "Comprar agora"}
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
