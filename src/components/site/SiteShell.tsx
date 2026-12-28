import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { site } from "@/lib/site";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link to="/" className="group flex items-baseline gap-2">
            <span className="text-display text-2xl tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
              {site.name}
            </span>
            <span className="text-sm" role="img" aria-label="Maiores de dezoito anos">🔞</span>
          </Link>
          <nav aria-label="Navegação principal">
            <Link to="/" className="eyebrow text-primary">Início</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
