import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Início" },
  { to: "/portfolio", label: "Portfólio" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
] as const;

const legalItems = [
  { to: "/termos", label: "Termos de Uso" },
  { to: "/privacidade", label: "Privacidade" },
  { to: "/cookies", label: "Cookies" },
  { to: "/reembolso", label: "Reembolso" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link
            to="/"
            className="group flex items-baseline gap-2"
            onClick={() => setMenuOpen(false)}
          >
            <span className="text-display text-2xl tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
              {site.name}
            </span>
            <span className="text-sm" role="img" aria-label="Maiores de dezoito anos">
              🔞
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="eyebrow text-muted-foreground transition-colors duration-300 hover:text-foreground"
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="border border-border p-2.5 text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground md:hidden"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
            <span className="sr-only">Abrir menu</span>
          </button>
        </div>

        {menuOpen ? (
          <nav
            id="site-menu"
            aria-label="Navegação principal"
            className="border-t border-border/60 bg-background/95 px-5 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="eyebrow block px-2 py-3 text-muted-foreground transition-colors hover:text-foreground"
                    activeProps={{ className: "text-primary" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border/60 bg-wine-deep/40">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-display text-3xl">
              {site.name} <span className="text-lg">🔞</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.tagline}
            </p>
            <p className="mt-4 text-xs text-muted-foreground/70">
              {site.city} · Conteúdo destinado a maiores de 18 anos.
            </p>
          </div>

          <div>
            <p className="eyebrow text-primary">Onde me encontrar</p>
            <ul className="mt-4 space-y-2.5">
              {site.channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    {channel.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-primary">Documentos</p>
            <ul className="mt-4 space-y-2.5">
              {legalItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={cn(
                      "text-sm text-muted-foreground underline-offset-4",
                      "transition-colors hover:text-foreground hover:underline",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
            <p>Textos legais em rascunho, pendientes de revisão jurídica.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
