import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const resolvePaddlePrice = createServerFn({ method: "GET" })
  .inputValidator((data) =>
    z
      .object({
        priceId: z.string().min(1),
        environment: z.enum(["sandbox", "live"]),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { gatewayFetch } = await import("@/lib/paddle.server");
    const response = await gatewayFetch(
      data.environment,
      `/prices?external_id=${encodeURIComponent(data.priceId)}`,
    );

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Payments request failed [${response.status}]: ${errorBody}`);
      throw new Error(`Provider request failed [${response.status}]: ${errorBody}`);
    }

    const result = (await response.json()) as { data?: Array<{ id?: string }> };
    const priceId = result.data?.[0]?.id;
    if (!priceId) {
      throw new Error("Price not found");
    }

    return priceId;
  });
