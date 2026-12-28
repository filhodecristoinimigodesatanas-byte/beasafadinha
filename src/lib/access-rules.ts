/*
 * Regra de quem pode baixar as fotografias.
 * Uma compra avulsa libera o pacote para sempre; uma assinatura libera enquanto
 * o período pago ainda não terminou.
 */

export type PurchaseRecord = { id: string };

export type SubscriptionRecord = { id: string; current_period_end: string | null };

export function hasActiveAccess(
  purchases: PurchaseRecord[],
  subscriptions: SubscriptionRecord[],
  now: Date = new Date(),
): boolean {
  if (purchases.length > 0) {
    return true;
  }

  return subscriptions.some((subscription) => {
    const end = subscription.current_period_end;
    return !end || new Date(end).getTime() > now.getTime();
  });
}
