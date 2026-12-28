export type MercadoPagoPaymentLike = {
  status?: string;
  currency_id?: string;
  transaction_amount?: number;
  transaction_details?: { total_paid_amount?: number } | null;
};

export type MercadoPagoOrderAmount = {
  amount: number;
  currency: string;
};

function toCents(value: number): number {
  return Math.round(value * 100);
}

export function isApprovedMercadoPagoPayment(
  payment: MercadoPagoPaymentLike,
  order: MercadoPagoOrderAmount,
): boolean {
  if (payment.status !== "approved" || payment.currency_id !== order.currency) {
    return false;
  }

  const paidAmount = payment.transaction_details?.total_paid_amount ?? payment.transaction_amount;
  return (
    typeof paidAmount === "number" &&
    Number.isFinite(paidAmount) &&
    toCents(paidAmount) === toCents(order.amount)
  );
}

function addOneMonth(date: Date): Date {
  const next = new Date(date.getTime());
  const day = next.getUTCDate();
  next.setUTCDate(1);
  next.setUTCMonth(next.getUTCMonth() + 1);
  const lastDay = new Date(Date.UTC(next.getUTCFullYear(), next.getUTCMonth() + 1, 0)).getUTCDate();
  next.setUTCDate(Math.min(day, lastDay));
  return next;
}

export function getNextMonthlyAccess(latestAccessUntil: string | null, now: Date = new Date()): string {
  let base = now;

  if (latestAccessUntil) {
    const latest = new Date(latestAccessUntil);
    if (latest.getTime() > now.getTime()) {
      base = latest;
    }
  }

  return addOneMonth(base).toISOString();
}
