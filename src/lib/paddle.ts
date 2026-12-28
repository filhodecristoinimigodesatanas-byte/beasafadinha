import { resolvePaddlePrice } from "@/lib/payments.functions";

const clientToken = import.meta.env["VITE_PAYMENTS_CLIENT_TOKEN"] as string | undefined;

type PaddleCheckoutOptions = {
  items: Array<{ priceId: string; quantity: number }>;
  customer?: { email: string };
  customData?: Record<string, string>;
  settings: {
    displayMode: "overlay";
    successUrl: string;
    allowLogout: false;
    variant: "one-page";
  };
};

type PaddleSdk = {
  Environment: { set: (environment: "sandbox" | "production") => void };
  Initialize: (options: { token: string }) => void;
  Checkout: { open: (options: PaddleCheckoutOptions) => void };
};

declare global {
  interface Window {
    Paddle?: PaddleSdk;
  }
}

export function getPaddleEnvironment(): "sandbox" | "live" {
  return clientToken?.startsWith("test_") ? "sandbox" : "live";
}

let paddleInitialized = false;

function initializeWindowPaddle() {
  const paddle = window.Paddle;
  if (!paddle || !clientToken) {
    throw new Error("Paddle.js is not available");
  }

  paddle.Environment.set(getPaddleEnvironment() === "sandbox" ? "sandbox" : "production");
  paddle.Initialize({ token: clientToken });
  paddleInitialized = true;
}

export async function initializePaddle() {
  if (paddleInitialized) {
    return;
  }

  if (!clientToken) {
    throw new Error("VITE_PAYMENTS_CLIENT_TOKEN is not set");
  }

  if (window.Paddle) {
    initializeWindowPaddle();
    return;
  }

  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    script.async = true;
    script.onload = () => {
      try {
        initializeWindowPaddle();
        resolve();
      } catch (error) {
        reject(error);
      }
    };
    script.onerror = () => reject(new Error("Não foi possível carregar o pagamento."));
    document.head.appendChild(script);
  });
}

export async function getPaddlePriceId(priceId: string): Promise<string> {
  const environment = getPaddleEnvironment();
  return resolvePaddlePrice({ data: { priceId, environment } });
}
