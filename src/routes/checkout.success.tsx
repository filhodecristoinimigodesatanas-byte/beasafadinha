import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

import { site } from "@/lib/site";

export const Route = createFileRoute("/checkout/success")({
  head: () => ({
    meta: [
      { title: "Compra concluída — Bea Pereira" },
      { name: "description", content: "Confirmação da compra do pacote de fotografias florais." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Compra concluída — Bea Pereira" },
      { property: "og:description", content: "Seu pagamento foi concluído." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckoutSuccess,
});

function CheckoutSuccess() {
  return (
    <section className="stage-glow flex min-h-[70vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-lg border border-primary/25 bg-card/70 p-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto size-10 text-primary" aria-hidden="true" />
        <p className="eyebrow mt-6 text-primary">Pagamento concluído</p>
        <h1 className="text-display mt-4 text-4xl">Obrigado pela sua compra.</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Seu pagamento foi concluído. Se precisar de ajuda com as fotografias, escreva para {site.email}.
        </p>
        <Link
          to="/fotos"
          className="mt-8 inline-flex items-center justify-center bg-primary px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Voltar às fotografias
        </Link>
      </div>
    </section>
  );
}
