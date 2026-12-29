import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Aviso de privacidade — Bea Pereira" },
      {
        name: "description",
        content: "Como Bea Pereira coleta, usa, compartilha e protege dados pessoais na venda de fotografias florais.",
      },
      { property: "og:title", content: "Aviso de privacidade — Bea Pereira" },
      {
        property: "og:description",
        content: "Dados pessoais, pagamentos, cookies, estatísticas de visita e direitos dos visitantes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacidade"
      title="Aviso de privacidade"
      intro="Este aviso explica quais dados são tratados neste site e quais escolhas você tem. Última atualização: 28 de dezembro de 2026."
    >
      <LegalSection title="Quem controla os dados">
        <p>
          <strong className="text-foreground">Bea Pereira</strong> é a controladora dos dados pessoais tratados para
          apresentar, vender e entregar as fotografias florais digitais deste site. Para assuntos de privacidade,
          escreva para{" "}
          <a href={`mailto:${site.email}`} className="text-primary underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Dados coletados e finalidades">
        <p>
          Coletamos o e-mail informado no checkout, identificadores e situação da compra ou assinatura, um código de
          acesso associado aos downloads e mensagens que você envia ao suporte.
        </p>
        <p>
          Esses dados são usados para processar e confirmar pedidos, entregar as fotografias, administrar a
          assinatura, prestar suporte, prevenir fraude e manter a segurança do serviço. As bases legais são a
          execução do contrato, o cumprimento de obrigações legais e o legítimo interesse em operar e proteger o
          site, conforme o caso.
        </p>
        <p>O pagamento ocorre no checkout do Mercado Pago; este site não solicita os dados do seu cartão em campos próprios.</p>
      </LegalSection>

      <LegalSection title="Com quem os dados são compartilhados">
        <p>
          Enviamos ao Mercado Pago o e-mail informado, a descrição e o valor do produto e o identificador do pedido
          para abrir o checkout. Consulte a política de privacidade apresentada pelo Mercado Pago para conhecer
          as regras aplicáveis ao tratamento de dados por esse serviço.
        </p>
        <p>
          A Lovable fornece hospedagem e estatísticas de visitantes. Também podemos compartilhar dados com
          prestadores de serviço, assessores profissionais e autoridades quando a lei exigir.
        </p>
        <p>
          As fontes do site são carregadas pelo Google Fonts. Para isso, seu navegador se conecta aos servidores do
          Google, o que pode enviar dados técnicos, como endereço IP e informações do navegador.
        </p>
      </LegalSection>

      <LegalSection title="Estatísticas de visitantes da Lovable">
        <p>
          A análise de visitantes da Lovable não usa cookies, não armazena nada no seu dispositivo, não guarda
          endereços IP e não identifica você. A Lovable coleta esses dados para nós. A{" "}
          <a
            href="https://lovable.dev/privacy"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            política de privacidade da Lovable
          </a>{" "}
          explica como ela os trata.
        </p>
        <p>
          Neste site, ela registra as páginas visitadas, de onde você veio, seu país, navegador, sistema operacional
          e tipo de dispositivo, quanto tempo você fica, a velocidade de carregamento das páginas, erros e cliques
          em botões e links. Dados detalhados são mantidos por 90 dias e resumos diários por um ano.
        </p>
        <p>
          Registramos cliques e outras ações para todos os visitantes, a menos que seu navegador envie um sinal de
          Global Privacy Control.
        </p>
        <p>
          Contamos estatísticas básicas de visita para todos os visitantes: páginas visitadas, tempo na página,
          velocidade e erros. Isso não usa cookies e não identifica você.
        </p>
      </LegalSection>

      <LegalSection title="Cookies e armazenamento no navegador">
        <p>
          Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que cada página
          carregada venha da mesma versão do site. Não contém informações sobre você e expira em até 7 dias.
        </p>
        <p>
          O site também salva no navegador um código de acesso para associar a compra aos downloads. Esse código
          fica no armazenamento local do navegador e não é um cookie.
        </p>
      </LegalSection>

      <LegalSection title="Retenção">
        <p>
          Os registros de compra e assinatura são mantidos enquanto o acesso estiver ativo e pelos períodos
          necessários para cumprir obrigações legais, fiscais e de defesa de direitos. Mensagens de suporte são
          mantidas pelo tempo necessário para resolver o pedido e documentar o atendimento.
        </p>
        <p>Quando os dados não forem mais necessários, serão excluídos ou anonimizados.</p>
      </LegalSection>

      <LegalSection title="Seus direitos">
        <p>
          Nos termos da legislação aplicável, você pode pedir confirmação e acesso aos seus dados, correção,
          anonimização, bloqueio ou eliminação de dados desnecessários, portabilidade quando cabível, informações
          sobre compartilhamento e revogação de consentimento. Você também pode apresentar reclamação à autoridade
          de proteção de dados competente.
        </p>
      </LegalSection>

      <LegalSection title="Segurança">
        <p>
          Adotamos medidas técnicas e organizacionais adequadas para proteger os dados, incluindo controles de
          acesso, armazenamento privado das fotografias e links temporários de download.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
