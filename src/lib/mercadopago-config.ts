const PUBLISHED_ORIGIN = "https://pixel-perfect-playback-8748.lovable.app";
const PUBLISHED_HOST = "pixel-perfect-playback-8748.lovable.app";
const PREVIEW_WEBHOOK_ORIGIN = "https://project--acef9f82-5c50-4dd1-8b3e-ef1d9a5a4bf6-dev.lovable.app";

export function getMercadoPagoBackOrigin(browserOrigin: string): string {
  try {
    const origin = new URL(browserOrigin);
    if (origin.protocol === "https:" && origin.hostname === PUBLISHED_HOST) {
      return origin.origin;
    }
  } catch {
    // O endereço público é usado quando a origem do navegador não é válida.
  }

  return PUBLISHED_ORIGIN;
}

export function getMercadoPagoNotificationUrl(isDevelopment: boolean): string {
  const origin = isDevelopment
    ? PREVIEW_WEBHOOK_ORIGIN
    : "https://project--acef9f82-5c50-4dd1-8b3e-ef1d9a5a4bf6.lovable.app";
  return `${origin}/api/public/mercadopago-webhook`;
}
