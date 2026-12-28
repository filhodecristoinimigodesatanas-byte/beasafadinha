import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const Route = createFileRoute("/reembolso")({
  head: () => ({
    meta: [
      { title: "Política de Reembolso — Bea Pereira 🔞" },
      {
        name: "description",
        content:
          "Condições para devolução de valores pagos por material fotográfico. Rascunho pendente de revisão jurídica.",
      },
      { property: "og:title", content: "Política de Reembolso — Bea Pereira 🔞" },
      {
        property: "og:description",
        content: "Condições para devolução de valores pagos. Rascunho para revisão jurídica.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Reembolso,
});

function Reembolso() {
  return (
    <LegalPage
      eyebrow="Documento · rascunho"
      title="Política de Reembolso"
      updated="28 de dezembro de 2026"
      intro="Este site não processa pagamentos. A política abaixo se aplica a valores combinados e pagos em canais externos, e ainda depende de revisão jurídica antes de ser usada."
      sections={[
        {
          title: "1. Prazo de arrependimento",
          body: [
            "Para compras fechadas à distância, o Código de Defesa do Consumidor prevê o direito de arrependimento em até 7 dias corridos, contados da contratação.",
            "Esse prazo não se aplica quando o conteúdo já foi entregue e você teve acesso efetivo ao material.",
          ],
        },
        {
          title: "2. Quando o reembolso é devido",
          body: [
            "Material não entregue dentro do prazo combinado.",
            "Material entregue em desacordo com o que foi contratado: quantidade, formato ou conteúdo diferentes do acordado.",
            "Cobrança duplicada ou valor diferente do combinado.",
          ],
        },
        {
          title: "3. Quando o reembolso não é devido",
          body: [
            "Pedido feito após o acesso efetivo ao material, sem falha na entrega.",
            "Insatisfação estética com um trabalho autoral, quando o briefing foi seguido.",
          ],
        },
        {
          title: "4. Como solicitar",
          body: [
            `Envie um e-mail para ${site.email} com a data da compra, o valor, o canal de pagamento e o que aconteceu.`,
            "A análise é feita em até 5 dias úteis. Quando aprovado, o estorno segue o prazo da operadora ou do meio de pagamento usado.",
          ],
        },
        {
          title: "5. Remoção por motivo legal",
          body: [
            "Se uma fotografia precisar ser retirada por determinação legal, por pedido de pessoa fotografada ou por violação de autorização, o valor proporcional à parte indisponível será devolvido, mesmo fora dos prazos acima.",
          ],
        },
      ]}
    />
  );
}
