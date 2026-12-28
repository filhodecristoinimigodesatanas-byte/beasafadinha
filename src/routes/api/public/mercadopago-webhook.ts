import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/mercadopago-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const url = new URL(request.url);
        const type = url.searchParams.get("type") ?? url.searchParams.get("topic");
        const paymentId = url.searchParams.get("data.id") ?? url.searchParams.get("id");

        if (type !== "payment" || !paymentId || !/^\d+$/.test(paymentId)) {
          return Response.json({ received: true });
        }

        try {
          const { confirmMercadoPagoPayment } = await import("@/lib/mercadopago-orders.server");
          await confirmMercadoPagoPayment(paymentId);
          return Response.json({ received: true });
        } catch (error) {
          console.error("Mercado Pago webhook error:", error);
          return new Response("Mercado Pago webhook error", { status: 500 });
        }
      },
    },
  },
});
