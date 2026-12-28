import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { site } from "@/lib/site";

export const Route = createFileRoute("/fotos")({
  head: () => ({
    meta: [
      { title: "Fotografias de rosas — Bea Pereira" },
      {
        name: "description",
        content: "Fotografias florais de Bea Pereira: rosas da horta, pétalas, cores e detalhes naturais.",
      },
      { property: "og:title", content: "Fotografias de rosas — Bea Pereira" },
      {
        property: "og:description",
        content: "Fotografias de rosas e seus detalhes naturais.",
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
              As fotografias de rosas ainda não foram publicadas. A venda será disponibilizada após a inclusão das fotos e a configuração do pagamento.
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
