import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { site } from "@/lib/site";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Preços das fotografias — Bea Pereira" },
      {
        name: "description",
        content: `Pacote de fotografias florais por ${site.price.label} ou assinatura por ${site.subscription.label} ${site.subscription.interval}.`,
      },
      { property: "og:title", content: "Preços das fotografias — Bea Pereira" },
      {
        property: "og:description",
        content: `Escolha o pacote avulso por ${site.price.label} ou a assinatura mensal por ${site.subscription.label}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PricingPage,
});

const benefits = {
  package: ["Pagamento único", "Download após a confirmação do pagamento", "Acesso às fotografias incluídas no pacote"],
  subscription: ["Cada pagamento libera um mês de acesso", "Renovação manual por Pix, boleto ou cartão", "Sem cobrança automática"],
};

function PricingPage() {
  return (
    <section className="stage-glow relative overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div>
          <p className="eyebrow text-primary">Fotografias florais</p>
          <h1 className="text-display mt-5 text-4xl leading-tight sm:text-6xl">Preços das fotografias</h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Escolha o pacote avulso ou o acesso mensal. Os preços estão em reais e o pagamento é processado
            pelo Mercado Pago.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div>
            <article className="h-full border border-primary/25 bg-card/70 p-7 sm:p-9">
              <p className="eyebrow text-primary">Compra única</p>
              <h2 className="text-display mt-4 text-3xl">Pacote de fotografias</h2>
              <p className="text-display mt-6 text-5xl text-primary">{site.price.label}</p>
              <ul className="mt-7 space-y-3">
                {benefits.package.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div>
            <article className="h-full border border-primary/25 bg-card/70 p-7 sm:p-9">
              <p className="eyebrow text-primary">Acesso mensal</p>
              <h2 className="text-display mt-4 text-3xl">Fotografias por um mês</h2>
              <p className="text-display mt-6 text-5xl text-primary">{site.subscription.label}</p>
              <p className="mt-2 text-sm text-muted-foreground">{site.subscription.interval}</p>
              <ul className="mt-7 space-y-3">
                {benefits.subscription.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        <div className="mt-10">
          <Link
            to="/fotos"
            className="inline-flex items-center justify-center bg-primary px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Comprar ou renovar
          </Link>
        </div>
      </div>
    </section>
  );
}
