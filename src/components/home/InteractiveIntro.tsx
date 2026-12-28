import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Apresentação interativa: uma pergunta por vez, com barra de progresso.
 * Qualquer resposta avança — não há certo ou errado.
 */
export function InteractiveIntro() {
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = site.questions.length;
  const question = site.questions[step];
  const answered = finished ? total : step;
  const progress = Math.round((answered / total) * 100);

  function advance() {
    if (step + 1 >= total) {
      setFinished(true);
      return;
    }
    setStep(step + 1);
  }

  return (
    <div className="border border-border/70 bg-card/60 p-7 backdrop-blur-sm sm:p-11">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-muted-foreground">
          {finished ? "Tudo certo" : `Pergunta ${step + 1} de ${total}`}
        </p>
        <p className="eyebrow text-primary">{progress}%</p>
      </div>

      <div className="mt-4 h-px w-full bg-border" role="presentation">
        <div
          className="h-px bg-primary transition-[width] duration-700 ease-out motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      {finished ? (
        <div key="finished" className="animate-rise mt-9 text-center">
          <h3 className="text-display text-3xl sm:text-4xl">
            Sua coleção exclusiva está a um clique
          </h3>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Escolha uma produção no portfólio e me diga o que você procura. Eu respondo direto, sem
            intermediários.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/portfolio"
              className="bg-primary px-8 py-4 text-xs font-medium tracking-[0.18em] text-primary-foreground uppercase transition-all duration-300 hover:shadow-[0_0_34px_-8px_oklch(0.565_0.235_22/90%)]"
            >
              Conhecer os pacotes
            </Link>
            <Link
              to="/contato"
              className="border border-border px-8 py-4 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase transition-colors duration-300 hover:border-primary/60 hover:text-foreground"
            >
              Falar comigo
            </Link>
          </div>
        </div>
      ) : question ? (
        <div key={step} className="animate-rise mt-9">
          <h3 className="text-display text-3xl leading-tight sm:text-4xl">{question.prompt}</h3>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={advance}
              className={cn(
                "flex-1 border border-primary/45 bg-primary/10 px-6 py-4 text-sm",
                "text-foreground transition-all duration-300",
                "hover:border-primary hover:bg-primary/20 hover:shadow-[0_0_28px_-10px_oklch(0.565_0.235_22/90%)]",
              )}
            >
              {question.yes}
            </button>
            <button
              type="button"
              onClick={advance}
              className="flex-1 border border-border px-6 py-4 text-sm text-muted-foreground transition-colors duration-300 hover:border-foreground/40 hover:text-foreground"
            >
              {question.no}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
