import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { capturePaypalOrder, createPaypalOrder } from "./paypal.server";

export const createPaypalOrderFn = createServerFn({ method: "POST" }).handler(async () => {
  const orderId = await createPaypalOrder();
  return { orderId };
});

export const capturePaypalOrderFn = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ orderId: z.string().min(1) }).parse(data))
  .handler(async ({ data }) => {
    const result = await capturePaypalOrder(data.orderId);
    return { status: result.status, captureId: result.captureId };
  });
