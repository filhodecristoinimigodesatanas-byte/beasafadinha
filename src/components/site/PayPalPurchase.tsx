import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { capturePaypalOrderFn, createPaypalOrderFn } from "@/lib/paypal.functions";
import { site } from "@/lib/site";

type PaypalButtonsOptions = {
  style: {
    layout: "vertical";
    color: "gold";
    shape: "pill";
    label: "paypal";
    height: number;
    tagline: false;
  };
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
            style: {
              layout: "vertical",
              color: "gold",
              shape: "pill",
              label: "paypal",
              height: 48,
              tagline: false,
            },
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
      <div className="border border-primary/40 bg-primary/10 p-5" role="status">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="eyebrow text-primary">Pagamento confirmado</p>
            <p className="mt-3 text-sm leading-relaxed text-foreground">
              Sua compra foi concluída. Escreva para {site.email} para receber as fotografias.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-busy={status === "loading"} data-testid="paypal-purchase">
      <div ref={containerRef} />
      {status === "loading" ? (
        <div className="space-y-3" aria-live="polite">
          <div className="h-12 animate-pulse rounded-full bg-muted" aria-hidden="true" />
          <p className="text-center text-xs text-muted-foreground">Carregando as opções de pagamento...</p>
        </div>
      ) : null}
      {status === "error" ? (
        <p className="border border-destructive/40 bg-destructive/10 p-4 text-sm text-foreground" aria-live="polite">
          {message}
        </p>
      ) : null}
    </div>
  );
}
