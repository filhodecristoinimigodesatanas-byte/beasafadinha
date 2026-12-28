import { createFileRoute, Link } from "@tanstack/react-router";

import { CollectionCard } from "@/components/home/CollectionCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { site } from "@/lib/site";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfólio — Bea Pereira 🔞" },
      {
        name: "description",
        content:
          "Todas as coleções de Bea Pereira: ensaios editoriais, retratos em luz baixa, bastidores e produções autorais. Somente maiores de 18 anos.",
      },
      { property: "og:title", content: "Portfólio — Bea Pereira 🔞" },
      {
        property: "og:description",
        content: "Ensaios editoriais, retratos e bastidores. Somente maiores de 18 anos.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const totalPhotos = site.collections.reduce((sum, collection) => sum + collection.photos, 0);

  return (
    <>
      <section className="stage-glow border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading
            eyebrow="Portfólio"
            title={
              <>
                {site.collections.length} coleções,
                <span className="block text-primary">{totalPhotos} fotografias</span>
              </>
            }
            description="Cada ensaio foi produzido com direção própria. As imagens abaixo são amostras: o material completo fica no canal que você escolher."
          />
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {site.collections.map((collection, index) => (
              <Reveal key={collection.slug} delay={(index % 3) * 110}>
                <CollectionCard collection={collection} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-24">
          <Reveal>
            <h2 className="text-display text-3xl leading-tight sm:text-5xl">
              Não encontrou o que procurava?
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Também produzo sob encomenda: ensaio autoral, parceria editorial ou uma série com a
              sua paleta. Me conte a ideia.
            </p>
            <Link
              to="/contato"
              className="mt-9 inline-flex items-center justify-center bg-primary px-10 py-4 text-xs font-medium tracking-[0.18em] text-primary-foreground uppercase transition-all duration-300 hover:shadow-[0_0_38px_-8px_oklch(0.565_0.235_22/90%)]"
            >
              Pedir um ensaio
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
