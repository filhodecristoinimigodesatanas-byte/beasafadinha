import { useState } from "react";

import { getPaddleEnvironment, getPaddlePriceId, initializePaddle, setCheckoutEventHandler } from "@/lib/paddle";
import { confirmPaddlePayment } from "@/lib/payments.functions";

type OpenCheckoutOptions = {
  priceId: string;
  quantity: number;
  successUrl: string;
  customerEmail: string;
  accessToken: string;
};

export function usePaddleCheckout() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const openCheckout = async ({ priceId, quantity, successUrl, customerEmail, accessToken }: OpenCheckoutOptions) => {
    setLoading(true);
    setError("");

    try {
      await initializePaddle();

      setCheckoutEventHandler((event) => {
        const transactionId = event.data?.transaction_id;
        if (event.name !== "checkout.completed" || !transactionId) {
          return;
        }

        void confirmPaddlePayment({
          data: { transactionId, token: accessToken, environment: getPaddleEnvironment() },
        }).catch((confirmError) => {
          console.error(confirmError);
        });
      });

      const paddlePriceId = await getPaddlePriceId(priceId);
      const paddle = window.Paddle;
      if (!paddle) {
        throw new Error("Paddle is not available");
      }

      paddle.Checkout.open({
        items: [{ priceId: paddlePriceId, quantity }],
        customer: { email: customerEmail },
        customData: { email: customerEmail, token: accessToken },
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
