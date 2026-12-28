import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Download } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { getAccessToken } from "@/lib/access";
import { getPhotoAccess, type DownloadItem } from "@/lib/payments.functions";
import { site } from "@/lib/site";

export const Route = createFileRoute("/checkout/success")({
  head: () => ({
    meta: [
      { title: "Compra concluída — Bea Pereira" },
      { name: "description", content: "Confirmação da compra e download das fotografias florais." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Compra concluída — Bea Pereira" },
      { property: "og:description", content: "Seu pagamento foi concluído." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckoutSuccess,
});

function CheckoutSuccess() {
  const [items, setItems] = useState<DownloadItem[] | null>(null);

  const load = useCallback(async () => {
    const token = getAccessToken();

    for (let attempt = 0; attempt < 4; attempt += 1) {
      const result = await getPhotoAccess({ data: { token } }).catch(() => ({ items: [] as DownloadItem[] }));
      setItems(result.items);
      if (result.items.length > 0) {
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section className="stage-glow flex min-h-[70vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-lg border border-primary/25 bg-card/70 p-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto size-10 text-primary" aria-hidden="true" />
        <p className="eyebrow mt-6 text-primary">Pagamento concluído</p>
        <h1 className="text-display mt-4 text-4xl">Obrigado pela sua compra.</h1>

        {items === null ? (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Confirmando seu pagamento...</p>
        ) : items.length > 0 ? (
          <div className="mt-8 text-left">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Suas fotografias estão liberadas. Toque em cada uma para baixar.
            </p>
            <ul className="mt-5 space-y-3">
              {items.map((item) => (
                <li key={item.url}>
                  <a
                    href={item.url}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Baixar {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-8">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Ainda não encontramos seu pagamento. Se você acabou de pagar, aguarde alguns segundos e toque em
              &ldquo;Ver minhas fotos&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => void load()}
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full border border-primary/45 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/10"
            >
              Ver minhas fotos
            </button>
          </div>
        )}

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Se precisar de ajuda, escreva para {site.email}.
        </p>
        <Link
          to="/fotos"
          className="mt-8 inline-flex items-center justify-center bg-primary px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Voltar às fotografias
        </Link>
      </div>
    </section>
  );
}
