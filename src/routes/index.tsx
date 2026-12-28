import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bea Pereira — Rosas e fotografia floral" },
      {
        name: "description",
        content:
          "Rosas da horta de Bea Pereira: conheça o espaço dedicado às flores e à venda de fotografias florais.",
      },
      { property: "og:title", content: "Bea Pereira — Rosas e fotografia floral" },
      {
        property: "og:description",
        content: "Rosas, pétalas e cores em um espaço dedicado à fotografia floral.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <section className="stage-glow relative overflow-hidden border-b border-border/60">
      <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="eyebrow text-primary">
            BEA PEREIRA 
          </p>
          <h1 className="text-display mt-6 text-5xl leading-[0.98] sm:text-7xl">
            Fotos da
            <span className="block text-primary">Rosinha 🌸</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            {site.intro}
          </p>
          <Link
            to="/fotos"
            className="mt-10 inline-flex items-center justify-center bg-primary px-9 py-4 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-primary/90"
          >
            FOTOS DA MINHA FLORZINHA 
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
