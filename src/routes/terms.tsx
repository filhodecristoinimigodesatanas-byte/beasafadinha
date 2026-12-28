import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Termos e condições — Bea Pereira" },
      {
        name: "description",
        content: "Termos e condições de Bea Pereira para a compra e a assinatura de fotografias florais digitais.",
      },
      { property: "og:title", content: "Termos e condições — Bea Pereira" },
      {
        property: "og:description",
        content: "Condições de uso, pagamento, propriedade intelectual e acesso às fotografias florais.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      eyebrow="Informações legais"
      title="Termos e condições"
      intro="Estes termos explicam as condições para usar este site e comprar ou assinar as fotografias florais digitais. Última atualização: 28 de dezembro de 2026."
    >
      <LegalSection title="Identificação da vendedora">
        <p>
          Este site é operado por{" "}
          <strong className="text-foreground">Bea Pereira</strong>, vendedora e responsável legal pela oferta, pela
          venda e pela entrega das fotografias florais digitais apresentadas aqui.
        </p>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Nome da vendedora: Bea Pereira</li>
          <li>Contato: {site.email}</li>
          <li>Local: {site.city}</li>
        </ul>
      </LegalSection>

      <LegalSection title="Vendedora e aceitação">
        <p>
          Estes Termos e Condições são celebrados entre você e{" "}
          <strong className="text-foreground">Bea Pereira</strong>, vendedora responsável pela oferta e pela venda
          das fotografias florais digitais apresentadas neste site. Ao continuar usando o site, comprar o pacote ou
          assinar o plano mensal, você celebra um contrato com Bea Pereira e concorda com estes termos.
        </p>
      </LegalSection>

      <LegalSection title="Produto, preços e acesso">
        <p>
          Bea Pereira oferece um pacote avulso de fotografias florais digitais por {site.price.label} e uma assinatura
          por {site.subscription.label} {site.subscription.interval}.
        </p>
        <p>
          Depois da confirmação do pagamento, o pacote avulso libera o download das fotografias incluídas. A
          assinatura mantém o acesso enquanto o período pago estiver ativo e é cobrada mensalmente até o
          cancelamento.
        </p>
      </LegalSection>

      <LegalSection title="Pagamentos e cancelamento">
        <p>
          Para as regras de pagamento, cobrança, impostos, cancelamento e reembolso, consulte também os{" "}
          <a
            href="https://www.paddle.com/legal/checkout-buyer-terms"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            Termos do Comprador da Paddle
          </a>
          . O cancelamento da assinatura interrompe as cobranças futuras, e o acesso permanece até o fim do período
          já pago.
        </p>
        <p>Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns.</p>
      </LegalSection>

      <LegalSection title="Uso permitido">
        <p>Você recebe uma licença pessoal, limitada, não exclusiva e intransferível para usar as fotografias adquiridas.</p>
        <p>
          Você não deve usar o serviço de forma ilegal, para fraude ou spam, para infringir direitos de propriedade
          intelectual, nem para interferir na segurança do site, incluindo malware, testes não autorizados ou
          coleta automatizada de conteúdo.
        </p>
        <p>
          Também não é permitido revender ou redistribuir as fotografias, contornar os controles de acesso ou
          compartilhar publicamente os links privados de download.
        </p>
      </LegalSection>

      <LegalSection title="Propriedade intelectual">
        <p>
          Bea Pereira mantém a titularidade do site, das fotografias, da marca e dos materiais apresentados. A compra ou
          a assinatura não transfere direitos autorais; ela concede somente a licença de uso descrita nestes termos.
        </p>
      </LegalSection>

      <LegalSection title="Suspensão e encerramento">
        <p>
          O acesso pode ser suspenso ou encerrado em caso de violação relevante destes termos, falta de pagamento,
          risco de segurança ou fraude, ou violações repetidas ou graves das regras de uso.
        </p>
      </LegalSection>

      <LegalSection title="Disponibilidade do serviço">
        <p>
          Não garantimos funcionamento ininterrupto ou livre de erros. Na medida permitida pela lei aplicável, são
          excluídas garantias implícitas de comercialização e adequação a uma finalidade específica.
        </p>
      </LegalSection>

      <LegalSection title="Contato">
        <p>
          Dúvidas sobre estes termos, sua compra ou sua assinatura podem ser enviadas para{" "}
          <a href={`mailto:${site.email}`} className="text-primary underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
