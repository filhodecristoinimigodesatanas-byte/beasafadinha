import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CollectionCard } from "@/components/home/CollectionCard";
import { InteractiveIntro } from "@/components/home/InteractiveIntro";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { site, steps } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bea Pereira 🔞 — Seu acesso ao exclusivo começa aqui" },
      {
        name: "description",
        content:
          "Fotografia autoral, editorial e intimista da modelo Bea Pereira. Confira as coleções e fale comigo diretamente. Somente maiores de 18 anos.",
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
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/portfolio"
                  className="group inline-flex items-center justify-center gap-2 bg-primary px-8 py-4 text-xs font-medium tracking-[0.18em] text-primary-foreground uppercase transition-all duration-300 hover:shadow-[0_0_38px_-8px_oklch(0.565_0.235_22/90%)]"
                >
                  Conhecer os pacotes
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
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

      <section className="border-b border-border/60">
        <div className="mx-auto w-full max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="Antes de continuar"
            title="Quatro perguntas, uma resposta por vez"
            description="Não existe certo ou errado: qualquer escolha avança. No final, você decide se quer ver as coleções."
            align="center"
            className="mb-12"
          />
          <Reveal delay={120}>
            <InteractiveIntro />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="Como funciona"
            title="Simples, direto e sem intermediários"
            description="Do primeiro clique até o material chegar até você."
          />
          <ol className="mt-14 grid gap-px overflow-hidden border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="bg-card p-7">
                <Reveal delay={index * 90}>
                  <p className="text-display text-4xl text-primary/70">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Vitrine"
              title="Coleções disponíveis"
              description="Cada ensaio tem direção, roteiro e uma paleta própria. As prévias abaixo são apenas uma amostra."
            />
            <Reveal delay={120} className="shrink-0">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 border-b border-primary/40 pb-1 text-xs font-medium tracking-[0.18em] text-primary uppercase transition-all duration-300 hover:gap-3 hover:border-primary"
              >
                Ver portfólio completo
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {site.collections.slice(0, 3).map((collection, index) => (
              <Reveal key={collection.slug} delay={index * 110}>
                <CollectionCard collection={collection} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="Onde me encontrar"
            title="Cada canal tem um propósito"
            description="Escolha o que faz mais sentido para você. Todos são meus e levam direto a mim."
          />
          <div className="mt-14 grid gap-px overflow-hidden border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
            {site.channels.map((channel, index) => (
              <Reveal key={channel.label} delay={index * 80}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="group flex h-full flex-col justify-between bg-card p-7 transition-colors duration-300 hover:bg-wine/25"
                >
                  <p className="text-display text-2xl transition-colors group-hover:text-primary">
                    {channel.label}
                  </p>
                  <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                    {channel.note}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="stage-glow">
        <div className="mx-auto w-full max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <Reveal>
            <p className="eyebrow text-primary">Próximo passo</p>
            <h2 className="text-display mt-5 text-4xl leading-tight sm:text-6xl">
              Me diga o que você procura
            </h2>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Conte qual coleção te interessou ou descreva a produção que você tem em mente. Eu
              respondo pessoalmente.
            </p>
            <Link
              to="/contato"
              className="mt-10 inline-flex items-center justify-center bg-primary px-10 py-4 text-xs font-medium tracking-[0.18em] text-primary-foreground uppercase transition-all duration-300 hover:shadow-[0_0_38px_-8px_oklch(0.565_0.235_22/90%)]"
            >
              Falar comigo agora
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
