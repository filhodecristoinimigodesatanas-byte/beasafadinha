import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { site } from "@/lib/site";

export const Route = createFileRoute("/fotos")({
  head: () => ({
    meta: [
      { title: "Fotos — Bea Pereira" },
      {
        name: "description",
        content: "Fotos de Bea Pereira: ensaios editoriais, retratos e bastidores das produções.",
      },
      { property: "og:title", content: "Fotos — Bea Pereira" },
      {
        property: "og:description",
        content: "Fotos de Bea Pereira: ensaios editoriais, retratos e bastidores das produções.",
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
          <h1 className="text-display mt-5 text-5xl leading-[0.98] sm:text-6xl">Fotos</h1>

          {site.photos.length === 0 ? (
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Nenhuma foto publicada ainda.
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
