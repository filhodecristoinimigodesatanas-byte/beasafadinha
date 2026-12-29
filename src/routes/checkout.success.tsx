import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Download, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { getAccessToken } from "@/lib/access";
import { confirmMercadoPagoOrder, getPhotoAccess, type DownloadItem } from "@/lib/payments.functions";
import { site } from "@/lib/site";

export const Route = createFileRoute("/checkout/success")({
  validateSearch: (search: Record<string, unknown>): { order?: string } =>
    typeof search["order"] === "string" ? { order: search["order"] } : {},
  head: () => ({
    meta: [
      { title: "Confirmação do pagamento — Bea Pereira" },
      { name: "description", content: "Confirmação do pagamento e download das fotografias florais." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Confirmação do pagamento — Bea Pereira" },
      { property: "og:description", content: "Consulte a confirmação do pagamento e o acesso às suas fotografias." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckoutSuccess,
});

function CheckoutSuccess() {
  const { order } = Route.useSearch();
  const confirmOrder = useServerFn(confirmMercadoPagoOrder);
  const fetchAccess = useServerFn(getPhotoAccess);
  const [items, setItems] = useState<DownloadItem[] | null>(null);
  const [accessUntil, setAccessUntil] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const { mutate: load, isPending, isError } = useMutation({
    mutationFn: async () => {
      const token = getAccessToken();
      const confirmation = order
        ? await confirmOrder({ data: { orderId: order, token } })
        : { confirmed: false, accessUntil: null, orderType: null };
      const access = await fetchAccess({ data: { token } });
      return { confirmation, items: access.items };
    },
    onSuccess: (result) => {
      setItems(result.items);
      setConfirmed(result.confirmation.confirmed || (!order && result.items.length > 0));
      setAccessUntil(result.confirmation.accessUntil);
    },
    onError: () => {
      setItems([]);
      setConfirmed(false);
    },
  });

  useEffect(() => {
    load();
  }, [load, order]);

  return (
    <section className="stage-glow flex min-h-[70vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-lg border border-primary/25 bg-card/70 p-8 text-center sm:p-10">
        {confirmed ? (
          <CheckCircle2 className="mx-auto size-10 text-primary" aria-hidden="true" />
        ) : (
          <LoaderCircle className="mx-auto size-10 text-primary" aria-hidden="true" />
        )}
        <p className="eyebrow mt-6 text-primary">{confirmed ? "Pagamento confirmado" : "Confirmação do pagamento"}</p>
        <h1 className="text-display mt-4 text-4xl">{confirmed ? "Obrigado pela sua compra." : "Confira seu acesso."}</h1>

        {items === null || isPending ? (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground" role="status">Confirmando seu pagamento...</p>
        ) : items.length > 0 ? (
          <div className="mt-8 text-left">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Suas fotografias estão liberadas. Toque em cada uma para baixar.
            </p>
            {accessUntil ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Acesso mensal até {new Date(accessUntil).toLocaleDateString("pt-BR", { timeZone: "UTC" })}. Para continuar, renove por {site.subscription.label}; não há cobrança automática.
              </p>
            ) : null}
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
            <p className="text-sm leading-relaxed text-muted-foreground" role="status">
              {isError
                ? "Não foi possível consultar seu acesso. Tente novamente."
                : confirmed
                  ? "Seu pagamento foi confirmado. Estamos preparando suas fotografias."
                  : "Ainda não encontramos seu pagamento confirmado. Se você acabou de pagar, aguarde alguns segundos e toque em “Já paguei · Ver minhas fotos”."}
            </p>
          </div>
        )}
        <button
          type="button"
          disabled={isPending}
          onClick={() => load()}
          className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full border border-primary/45 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/10 disabled:opacity-60"
        >
          Já paguei · Ver minhas fotos
        </button>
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
