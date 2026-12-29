import { createFileRoute, Link } from "@tanstack/react-router";
import { CreditCard, LockKeyhole } from "lucide-react";

import { MercadoPagoPurchase } from "@/components/site/MercadoPagoPurchase";
import { Reveal } from "@/components/site/Reveal";
import { site } from "@/lib/site";

export const Route = createFileRoute("/fotos")({
  head: () => ({
    meta: [
      { title: "Fotografias de rosas — Bea Pereira" },
      {
        name: "description",
        content:
          "Fotografias florais de Bea Pereira: rosas da horta, pétalas, cores e detalhes naturais. Pacote por R$ 50,00 ou assinatura por R$ 29,00 por mês.",
      },
      { property: "og:title", content: "Fotografias de rosas — Bea Pereira" },
      {
        property: "og:description",
        content: "Fotografias de rosas e seus detalhes naturais. Pacote por R$ 50,00 ou assinatura por R$ 29,00 por mês.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Fotos,
});

function Fotos() {
  return (
    <section className="stage-glow relative overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <Reveal>
          <p className="eyebrow text-primary">{site.name}</p>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-display text-4xl leading-[0.98] sm:text-5xl">Fotografias de rosas</h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Uma coleção dedicada às rosas da minha horta, com foco nas pétalas, nas cores e na beleza natural das flores.
              </p>
            </div>
            <p className="shrink-0 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Compra única ou acesso mensal
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-6" delay={80}>
          <div className="grid overflow-hidden border border-primary/25 bg-card/70 shadow-2xl shadow-wine-deep/20 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="order-2 flex min-h-64 items-center justify-center border-t border-border/70 bg-ivory p-6 md:order-1 md:border-r md:border-t-0">
              <img
                src={site.cover.src}
                alt={site.cover.alt}
                className="h-56 w-auto object-contain sm:h-64"
                fetchPriority="high"
              />
            </div>

            <div className="order-1 p-6 sm:p-8 md:order-2 md:p-6 lg:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4 md:flex-nowrap md:items-center">
                <div>
                  <p className="eyebrow text-primary">Pacote de fotografias</p>
                  <h2 className="text-display mt-3 text-2xl lg:text-3xl">Compre a coleção</h2>
                </div>
                <p className="text-display shrink-0 text-3xl leading-none text-primary lg:text-4xl">{site.price.label}</p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Pague uma vez pelo pacote ou renove seu acesso por um mês, sem cobrança automática.
              </p>

              <div className="mt-5 border border-primary/25 bg-background/70 p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CreditCard className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">Escolha como pagar</p>
                    <p className="mt-1 text-xs text-muted-foreground">Mercado Pago · compra avulsa ou renovação mensal</p>
                  </div>
                </div>

                <MercadoPagoPurchase />

                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                  <LockKeyhole className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                  Você verá a confirmação depois de concluir o pagamento.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {site.photos.length === 0 ? (
          <Reveal>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              As fotografias de rosas ainda não foram publicadas. Elas serão entregues após a confirmação do pagamento.            </p>
          </Reveal>
        ) : (
          <Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {site.photos.map((photo) => (
                <li key={photo.src} className="border border-border/70 bg-card/50">
                  <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal>
          <Link
            to="/"
            className="mt-8 inline-flex items-center justify-center border border-border px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
          >
            Voltar ao início
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
