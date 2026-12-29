import { createHmac, timingSafeEqual } from "node:crypto";

type MercadoPagoSignatureInput = {
  dataId: string;
  requestId: string;
  signatureHeader: string | null;
  secret: string | undefined;
};

/**
 * Validates Mercado Pago's webhook signature.
 * Manifest format documented by Mercado Pago:
 * id:<data.id>;request-id:<x-request-id>;ts:<ts>;
 */
export function isValidMercadoPagoWebhookSignature({
  dataId,
  requestId,
  signatureHeader,
  secret,
}: MercadoPagoSignatureInput): boolean {
  if (!secret || !dataId || !requestId || !signatureHeader) {
    return false;
  }

  const fields = new Map<string, string>();
  for (const part of signatureHeader.split(",")) {
    const separator = part.indexOf("=");
    if (separator <= 0) continue;
    fields.set(part.slice(0, separator).trim(), part.slice(separator + 1).trim());
  }

  const timestamp = fields.get("ts");
  const receivedHash = fields.get("v1");
  if (!timestamp || !receivedHash || !/^[a-f0-9]{64}$/i.test(receivedHash)) {
    return false;
  }

  const manifest = `id:${dataId};request-id:${requestId};ts:${timestamp};`;
  const expectedHash = createHmac("sha256", secret).update(manifest).digest();
  const receivedDigest = Buffer.from(receivedHash, "hex");

  return receivedDigest.length === expectedHash.length && timingSafeEqual(receivedDigest, expectedHash);
}
