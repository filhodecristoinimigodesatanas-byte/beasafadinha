import { useState } from "react";

import { getPaddlePriceId, initializePaddle } from "@/lib/paddle";

type OpenCheckoutOptions = {
  priceId: string;
  quantity: number;
  successUrl: string;
};

export function usePaddleCheckout() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const openCheckout = async ({ priceId, quantity, successUrl }: OpenCheckoutOptions) => {
    setLoading(true);
    setError("");

    try {
      await initializePaddle();
      const paddlePriceId = await getPaddlePriceId(priceId);
      const paddle = window.Paddle;
      if (!paddle) {
        throw new Error("Paddle is not available");
      }

      paddle.Checkout.open({
        items: [{ priceId: paddlePriceId, quantity }],
        settings: {
          displayMode: "overlay",
          successUrl,
          allowLogout: false,
          variant: "one-page",
        },
      });
    } catch (checkoutError) {
      console.error(checkoutError);
      setError("Não foi possível abrir o pagamento. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return { openCheckout, loading, error };
}
