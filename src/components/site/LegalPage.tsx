import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
};

export function LegalPage({ eyebrow, title, intro, children }: LegalPageProps) {
  return (
    <section className="stage-glow relative overflow-hidden">
      <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="eyebrow text-primary">{eyebrow}</p>
        <h1 className="text-display mt-5 text-4xl leading-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{intro}</p>
        <div className="mt-10 space-y-6">{children}</div>
        <Link
          to="/"
          className="mt-10 inline-flex items-center justify-center border border-border px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
        >
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border border-border/70 bg-card/60 p-6 sm:p-8">
      <h2 className="text-display text-2xl text-foreground sm:text-3xl">{title}</h2>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{children}</div>
    </section>
  );
}
