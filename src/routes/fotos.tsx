import { createFileRoute, Link } from "@tanstack/react-router";

import { PayPalPurchase } from "@/components/site/PayPalPurchase";
import { Reveal } from "@/components/site/Reveal";
import { site } from "@/lib/site";

export const Route = createFileRoute("/fotos")({
  head: () => ({
    meta: [
      { title: "Fotografias de rosas — Bea Pereira" },
      {
        name: "description",
        content:
          "Fotografias florais de Bea Pereira: rosas da horta, pétalas, cores e detalhes naturais. Pacote de fotografias por R$ 50,00 com pagamento pelo PayPal.",
      },
      { property: "og:title", content: "Fotografias de rosas — Bea Pereira" },
      {
        property: "og:description",
        content: "Fotografias de rosas e seus detalhes naturais. Pacote por R$ 50,00.",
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
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <p className="eyebrow text-primary">{site.name}</p>
          <h1 className="text-display mt-5 text-5xl leading-[0.98] sm:text-6xl">Fotografias de rosas</h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            Uma coleção dedicada às rosas da minha horta, com foco nas pétalas, nas cores e na beleza natural das flores.
          </p>

          {site.photos.length === 0 ? (
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              As fotografias de rosas ainda não foram publicadas. Elas serão entregues após a confirmação do pagamento.
            </p>
          ) : (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {site.photos.map((photo) => (
                <li key={photo.src} className="border border-border/70 bg-card/50">
                  <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal>
          <div className="mt-14 max-w-md border border-border/70 bg-card/50 p-8">
            <div className="mb-8 border border-border/70 bg-ivory p-4">
              <img
                src={site.cover.src}
                alt={site.cover.alt}
                className="mx-auto h-60 w-auto object-contain"
              />
            </div>
            <p className="eyebrow text-primary">Pacote de fotografias</p>
            <p className="text-display mt-3 text-5xl leading-none">{site.price.label}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Pagamento único pelo PayPal. Não é assinatura: você paga uma vez e o pacote é seu.
            </p>

            <div className="mt-8">
              <PayPalPurchase />
            </div>
          </div>
        </Reveal>

        <Reveal>
          <Link
            to="/"
            className="mt-12 inline-flex items-center justify-center border border-border px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
          >
            Voltar ao início
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
