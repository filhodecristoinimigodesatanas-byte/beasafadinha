import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bea Pereira 🔞 — Seu acesso ao exclusivo começa aqui" },
      {
        name: "description",
        content:
          "Site oficial de Bea Pereira. Somente maiores de 18 anos.",
      },
      { property: "og:title", content: "Bea Pereira 🔞 — Seu acesso ao exclusivo começa aqui" },
      {
        property: "og:description",
        content:
          "Ensaios editoriais, retratos em luz baixa e bastidores das produções. Somente maiores de 18 anos.",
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
    <>
      <section className="stage-glow relative overflow-hidden border-b border-border/60">
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
          <div>
            <Reveal>
              <p className="eyebrow text-primary">
                {site.name} 🔞 · {site.role}
              </p>
              <h1 className="text-display mt-6 text-5xl leading-[0.98] sm:text-7xl">
                Seu acesso ao exclusivo
                <span className="block text-primary">começa aqui.</span>
              </h1>
              <p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Descubra conteúdos especiais, fotografias exclusivas e experiências disponíveis
                somente para membros.
              </p>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:justify-self-end">
            <div className="relative w-full max-w-sm border border-border/70 bg-card/50 p-8 backdrop-blur-sm">
              <div
                aria-hidden="true"
                className="animate-halo absolute -inset-10 rounded-full bg-[radial-gradient(circle,oklch(0.565_0.235_22/26%)_0%,transparent_66%)] blur-2xl"
              />
              <div className="relative">
                <span className="text-6xl" role="img" aria-label="Maiores de dezoito anos">
                  🔞
                </span>
                <p className="eyebrow mt-6 text-primary">Acesso restrito</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Este site reúne fotografia autoral destinada a pessoas maiores de 18 anos. A
                  confirmação de idade aparece na entrada e vale para a sua sessão.
                </p>
                <div aria-hidden="true" className="hairline mt-7 h-px w-full" />
                <p className="mt-5 text-xs leading-relaxed text-muted-foreground/80">
                  Não pedimos documento, CPF ou selfie. Nada aqui substitui a aferição de idade do
                  serviço onde o material completo é publicado.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </>
  );
}
