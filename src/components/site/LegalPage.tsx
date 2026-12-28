import type { ReactNode } from "react";

import { Reveal } from "@/components/site/Reveal";

export type LegalSection = {
  title: string;
  body: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
};

export function LegalPage({ eyebrow, title, updated, intro, sections }: LegalPageProps) {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="eyebrow text-primary">{eyebrow}</p>
        <h1 className="text-display mt-5 text-5xl leading-tight sm:text-6xl">{title}</h1>
        <p className="mt-4 text-xs tracking-[0.14em] text-muted-foreground uppercase">
          Última atualização: {updated}
        </p>
        <div className="mt-8 text-sm leading-relaxed text-muted-foreground">{intro}</div>
      </Reveal>

      <div className="mt-14 space-y-12">
        {sections.map((section, index) => (
          <Reveal key={section.title} delay={Math.min(index * 60, 240)}>
            <section>
              <h2 className="text-display text-2xl sm:text-3xl">{section.title}</h2>
              <div className="mt-4 space-y-4">
                {section.body.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex} className="text-sm leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <div className="border border-border/70 bg-card/60 p-6">
          <p className="eyebrow text-primary">Aviso</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Este texto é um rascunho preparado para revisão por um advogado antes da publicação.
            Não use como documento definitivo.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
