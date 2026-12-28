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
          </Link>
          <nav aria-label="Navegação principal" className="flex items-center gap-5">
            <Link to="/" className="eyebrow text-primary">Início</Link>
            <Link to="/pricing" className="eyebrow text-muted-foreground transition-colors hover:text-primary">
              Preços
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border/60 bg-background/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-muted-foreground">© 2026 Bea Pereira · Fotografia floral</p>
          <nav aria-label="Links legais e de compra" className="flex flex-wrap gap-x-5 gap-y-3">
            <Link to="/fotos" className="text-xs text-muted-foreground transition-colors hover:text-primary">Fotos</Link>
            <Link to="/pricing" className="text-xs text-muted-foreground transition-colors hover:text-primary">Preços</Link>
            <Link to="/terms" className="text-xs text-muted-foreground transition-colors hover:text-primary">Termos e condições</Link>
            <Link to="/privacy" className="text-xs text-muted-foreground transition-colors hover:text-primary">Privacidade</Link>
            <Link to="/refund-policy" className="text-xs text-muted-foreground transition-colors hover:text-primary">Reembolso</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
