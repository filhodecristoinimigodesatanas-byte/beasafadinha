import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";

import { capturePaypalOrderFn, createPaypalOrderFn } from "@/lib/paypal.functions";
import { site } from "@/lib/site";

type PaypalButtonsOptions = {
  createOrder: () => Promise<string>;
  onApprove: (data: { orderID: string }) => Promise<void>;
  onError: (error: unknown) => void;
};

type PaypalSdk = {
  Buttons: (options: PaypalButtonsOptions) => { render: (element: HTMLElement) => void };
};

declare global {
  interface Window {
    paypal?: PaypalSdk;
  }
}

const SDK_ID = "paypal-sdk";

function loadPaypalSdk(clientId: string): Promise<void> {
  if (window.paypal) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const existing = document.getElementById(SDK_ID);
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("PayPal SDK não carregou")));
      return;
    }

    const script = document.createElement("script");
    script.id = SDK_ID;
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}`;
    script.async = true;
    script.addEventListener("load", () => resolve());
    script.addEventListener("error", () => reject(new Error("PayPal SDK não carregou")));
    document.head.appendChild(script);
  });
}

type Status = "loading" | "ready" | "paid" | "error";

export function PayPalPurchase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const createOrder = useServerFn(createPaypalOrderFn);
  const captureOrder = useServerFn(capturePaypalOrderFn);
  const [status, setStatus] = useState<Status>("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const clientId = import.meta.env["VITE_LOVABLE_CONNECTOR_PAYPAL_CLIENT_ID"];

    if (typeof clientId !== "string" || clientId.length === 0) {
      setStatus("error");
      setMessage("O PayPal ainda não está configurado neste site.");
      return;
    }

    let cancelled = false;

    loadPaypalSdk(clientId)
      .then(() => {
        if (cancelled) {
          return;
        }

        const sdk = window.paypal;
        const container = containerRef.current;

        if (!sdk || !container) {
          setStatus("error");
          setMessage("O PayPal não carregou. Recarregue a página e tente de novo.");
          return;
        }

        sdk
          .Buttons({
            createOrder: async () => {
              const { orderId } = await createOrder();
              return orderId;
            },
            onApprove: async (data) => {
              const result = await captureOrder({ data: { orderId: data.orderID } });

              if (result.status === "COMPLETED") {
                setStatus("paid");
                setMessage("");
              } else {
                setStatus("error");
                setMessage("O pagamento não foi confirmado. Tente novamente.");
              }
            },
            onError: (error) => {
              console.error(error);
              setStatus("error");
              setMessage("Algo deu errado durante o pagamento. Tente novamente.");
            },
          })
          .render(container);

        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) {
          return;
        }

        setStatus("error");
        setMessage("O PayPal não carregou. Recarregue a página e tente de novo.");
      });

    return () => {
      cancelled = true;
    };
  }, [createOrder, captureOrder]);

  if (status === "paid") {
    return (
      <div className="border border-primary/40 bg-primary/10 p-6" role="status">
        <p className="eyebrow text-primary">Pagamento confirmado</p>
        <p className="mt-3 text-sm leading-relaxed text-foreground">
          Sua compra foi concluída. Escreva para {site.email} para receber as fotografias.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div ref={containerRef} />
      {status === "loading" ? (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Carregando o pagamento...
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {message}
        </p>
      ) : null}
    </div>
  );
}
