import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { site } from "@/lib/site";

const principles = [
  {
    title: "Direção antes da câmera",
    text: "Nada é improvisado. Cada produção tem roteiro, paleta e referências definidas antes do primeiro clique.",
  },
  {
    title: "Consentimento em primeiro lugar",
    text: "Toda fotografia nasce de um acordo claro sobre uso, divulgação e prazo. O que não foi combinado, não sai.",
  },
  {
    title: "Discrição real",
    text: "Seu nome, seu e-mail e sua conversa ficam entre nós. Não vendo listas, não compartilho contatos, não faço marketing com seus dados.",
  },
  {
    title: "Trabalho autoral",
    text: "As imagens são minhas ou feitas em colaboração creditada. Não republico material de terceiros.",
  },
];

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre — Bea Pereira 🔞" },
      {
        name: "description",
        content:
          "Quem é Bea Pereira, como nascem as produções e quais compromissos guiam o trabalho. Somente maiores de 18 anos.",
      },
      { property: "og:title", content: "Sobre — Bea Pereira 🔞" },
      {
        property: "og:description",
        content: "Fotografia autoral, direção própria e consentimento em primeiro lugar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <>
      <section className="stage-glow border-b border-border/60">
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden border border-border/70 bg-[linear-gradient(160deg,oklch(0.315_0.125_12)_0%,oklch(0.135_0.016_18)_60%,oklch(0.225_0.085_10)_100%)]">
              <div
                aria-hidden="true"
                className="animate-halo absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,oklch(0.565_0.235_22/32%)_0%,transparent_65%)]"
              />
              <p className="text-display absolute bottom-6 left-6 text-3xl">
                {site.name} <span className="text-lg">🔞</span>
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow text-primary">Sobre</p>
              <h1 className="text-display mt-5 text-5xl leading-[1.02] sm:text-6xl">
                Eu faço a fotografia
                <span className="block text-primary">que eu queria ver.</span>
              </h1>
              <p className="mt-7 text-base leading-relaxed text-muted-foreground">{site.intro}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Trabalho com uma equipe pequena e fixa. Isso me permite manter o mesmo cuidado do
                primeiro ao último take, e responder pessoalmente a quem me procura.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center bg-primary px-8 py-4 text-xs font-medium tracking-[0.18em] text-primary-foreground uppercase transition-all duration-300 hover:shadow-[0_0_38px_-8px_oklch(0.565_0.235_22/90%)]"
                >
                  Ver as coleções
                </Link>
                <Link
                  to="/contato"
                  className="inline-flex items-center justify-center border border-border px-8 py-4 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase transition-colors duration-300 hover:border-primary/60 hover:text-foreground"
                >
                  Falar comigo
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="Compromissos"
            title="O que não muda em nenhuma produção"
          />
          <div className="mt-14 grid gap-px overflow-hidden border border-border/70 bg-border/70 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <div key={principle.title} className="bg-card p-8">
                <Reveal delay={index * 90}>
                  <h2 className="text-display text-2xl">{principle.title}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {principle.text}
                  </p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-24">
          <Reveal>
            <h2 className="text-display text-3xl leading-tight sm:text-5xl">
              Vamos conversar sobre o seu projeto
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Ensaio autoral, parceria editorial ou acesso a uma coleção existente.
            </p>
            <Link
              to="/contato"
              className="mt-9 inline-flex items-center justify-center bg-primary px-10 py-4 text-xs font-medium tracking-[0.18em] text-primary-foreground uppercase transition-all duration-300 hover:shadow-[0_0_38px_-8px_oklch(0.565_0.235_22/90%)]"
            >
              Começar a conversa
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
