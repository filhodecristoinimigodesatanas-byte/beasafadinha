import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: "Política de reembolso — Bea Pereira" },
      {
        name: "description",
        content: "Como pedir reembolso da compra ou da assinatura de fotografias florais de Bea Pereira em até 30 dias.",
      },
      { property: "og:title", content: "Política de reembolso — Bea Pereira" },
      {
        property: "og:description",
        content: "Prazo de 30 dias e instruções para solicitar reembolso à Paddle ou a Bea Pereira.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RefundPolicyPage,
});

function RefundPolicyPage() {
  return (
    <LegalPage
      eyebrow="Compras e assinaturas"
      title="Política de reembolso"
      intro="Você tem 30 dias corridos para solicitar um reembolso. Esta política vale para o pacote avulso e para as cobranças da assinatura de fotografias florais."
    >
      <LegalSection title="Prazo de 30 dias">
        <p>
          Oferecemos garantia de reembolso de 30 dias. Se você não estiver satisfeito com a compra, pode solicitar
          o reembolso integral em até 30 dias corridos da data do pedido.
        </p>
        <p>
          Para a assinatura, a solicitação pode ser feita em até 30 dias corridos da cobrança correspondente. O
          cancelamento da assinatura interrompe as cobranças futuras.
        </p>
      </LegalSection>

      <LegalSection title="Como solicitar">
        <p>
          Para pedir um reembolso, visite{" "}
          <a
            href="https://paddle.net"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            paddle.net
          </a>{" "}
          ou escreva para{" "}
          <a href={`mailto:${site.email}`} className="text-primary underline underline-offset-4">
            {site.email}
          </a>
          . Informe o e-mail usado na compra e, se tiver, o número do pedido ou do recibo.
        </p>
        <p>Os reembolsos são processados pelo nosso provedor de pagamentos, a Paddle.</p>
      </LegalSection>

      <LegalSection title="Ajuda com sua compra">
        <p>
          Se o download não estiver disponível ou se você tiver qualquer dúvida sobre a cobrança, entre em contato
          pelo e-mail acima para que possamos ajudar.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
