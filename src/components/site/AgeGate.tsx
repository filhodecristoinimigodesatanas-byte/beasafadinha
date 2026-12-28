import { useEffect, useState, type ReactNode } from "react";

import { site } from "@/lib/site";

const OPENING_KEY = "bea-pereira:opening-seen";
const ACCEPTED_KEY = "bea-pereira:age-accepted";
const DENIED_KEY = "bea-pereira:age-denied";

type Stage = "loading" | "opening" | "notice" | "granted" | "denied";

function readFlag(key: string): boolean {
  try {
    return sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function writeFlag(key: string): void {
  try {
    sessionStorage.setItem(key, "1");
  } catch {
    /* armazenamento indisponível: o aviso volta a aparecer na próxima carga */
  }
}

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/**
 * Portão de idade em três momentos:
 * 1. abertura 🔞 (uma vez por sessão);
 * 2. aviso com "sim" / "não";
 * 3. conteúdo liberado, ou tela de bloqueio para quem declara ser menor.
 */
export function AgeGate({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<Stage>("loading");

  useEffect(() => {
    if (readFlag(DENIED_KEY)) {
      setStage("denied");
      return;
    }
    if (readFlag(ACCEPTED_KEY)) {
      setStage("granted");
      return;
    }
    if (readFlag(OPENING_KEY)) {
      setStage("notice");
      return;
    }
    writeFlag(OPENING_KEY);
    setStage("opening");
  }, []);

  useEffect(() => {
    if (stage !== "opening") return;
    const timer = window.setTimeout(() => setStage("notice"), prefersReducedMotion() ? 400 : 2100);
    return () => window.clearTimeout(timer);
  }, [stage]);

  if (stage === "granted") return <>{children}</>;

  if (stage === "loading") {
    return <div className="min-h-screen bg-background" aria-hidden="true" />;
  }

  if (stage === "denied") return <DeniedScreen />;

  if (stage === "opening") return <OpeningScreen />;

  return (
    <NoticeScreen
      onAccept={() => {
        writeFlag(ACCEPTED_KEY);
        setStage("granted");
      }}
      onDeny={() => {
        writeFlag(DENIED_KEY);
        setStage("denied");
      }}
    />
  );
}

function OpeningScreen() {
  return (
    <div className="stage-glow fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      <div className="relative flex flex-col items-center">
        <div
          aria-hidden="true"
          className="animate-halo absolute -inset-24 rounded-full bg-[radial-gradient(circle,oklch(0.565_0.235_22/38%)_0%,transparent_68%)] blur-2xl"
        />
        <span
          className="animate-zoom-slow relative text-[7rem] leading-none sm:text-[11rem]"
          role="img"
          aria-label="Conteúdo para maiores de dezoito anos"
        >
          🔞
        </span>
      </div>
      <p className="eyebrow animate-rise absolute bottom-14 text-muted-foreground">
        {site.mark}
      </p>
    </div>
  );
}

function NoticeScreen({ onAccept, onDeny }: { onAccept: () => void; onDeny: () => void }) {
  return (
    <div className="stage-glow fixed inset-0 z-50 flex items-center justify-center px-5 py-10">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-notice-title"
        className="animate-rise w-full max-w-lg border border-border/70 bg-card/80 p-8 text-center backdrop-blur-xl sm:p-12"
      >
        <p className="eyebrow text-primary">Aviso de idade</p>
        <h1 id="age-notice-title" className="text-display mt-5 text-4xl sm:text-5xl">
          Este site é para maiores de 18 anos
        </h1>
        <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
          Reúno fotografia autoral e editorial. Para continuar, confirme que você tem 18 anos ou
          mais. Não pedimos documento, CPF ou selfie aqui.
        </p>

        <div className="mt-9 flex flex-col gap-3">
          <button
            type="button"
            onClick={onAccept}
            className="group relative w-full overflow-hidden bg-primary px-6 py-4 text-xs font-medium tracking-[0.18em] text-primary-foreground uppercase transition-all duration-300 hover:shadow-[0_0_38px_-6px_oklch(0.565_0.235_22/85%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span className="relative z-10">Sim, tenho 18 anos ou mais</span>
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
            />
          </button>
          <button
            type="button"
            onClick={onDeny}
            className="w-full border border-border px-6 py-4 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase transition-colors duration-300 hover:border-primary/60 hover:text-foreground"
          >
            Não, sou menor de idade
          </button>
        </div>

        <p className="mt-7 text-[0.7rem] leading-relaxed text-muted-foreground/80">
          Esta é uma declaração sua, usada apenas para liberar a navegação neste site.
        </p>
      </div>
    </div>
  );
}

function DeniedScreen() {
  return (
    <div className="stage-glow flex min-h-screen items-center justify-center px-5 py-16">
      <div className="max-w-md text-center">
        <span className="text-6xl" role="img" aria-label="Proibido para menores">
          🔞
        </span>
        <h1 className="text-display mt-6 text-4xl">Acesso encerrado</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Este site reúne conteúdo destinado exclusivamente a pessoas maiores de 18 anos. Feche
          esta aba para sair.
        </p>
      </div>
    </div>
  );
}
