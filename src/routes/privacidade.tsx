import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Bea Pereira 🔞" },
      {
        name: "description",
        content:
          "Como a Bea Pereira trata dados pessoais no site, conforme a LGPD. Rascunho pendente de revisão jurídica.",
      },
      { property: "og:title", content: "Política de Privacidade — Bea Pereira 🔞" },
      {
        property: "og:description",
        content: "Como seus dados pessoais são tratados neste site. Rascunho para revisão jurídica.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacidade,
});

function Privacidade() {
  return (
    <LegalPage
      eyebrow="Documento · rascunho"
      title="Política de Privacidade"
      updated="28 de dezembro de 2026"
      intro="Esta política descreve quais dados pessoais este site trata e para quê, em conformidade com a Lei Geral de Proteção de Dados (Lei 13.709/2018)."
      sections={[
        {
          title: "1. Dados que este site trata",
          body: [
            "O site não cria contas e não guarda mensagens. O formulário de contato apenas abre o seu aplicativo de e-mail com a mensagem pronta: o que você escrever vai para a sua caixa de saída, não para um banco de dados deste site.",
            "A confirmação de idade fica salva somente no seu navegador, durante a sessão, e é apagada quando a aba é fechada.",
          ],
        },
        {
          title: "2. Finalidades e base legal",
          body: [
            "Finalidade: permitir que você navegue, entenda o trabalho e entre em contato. Base legal: execução de procedimento a pedido do titular e legítimo interesse em limitar o acesso a maiores de 18 anos.",
            "Não usamos esses dados para publicidade, perfilamento ou venda a terceiros.",
          ],
        },
        {
          title: "3. Compartilhamento",
          body: [
            "Não compartilhamos dados pessoais com terceiros para fins comerciais. Prestadores técnicos (hospedagem e e-mail) podem acessar informações estritamente necessárias ao funcionamento do serviço.",
            "Os links para outras plataformas levam a serviços independentes, com políticas próprias.",
          ],
        },
        {
          title: "4. Retenção",
          body: [
            "A marca de idade na sessão é eliminada ao fechar a aba. Mensagens trocadas por e-mail ficam na sua caixa e na minha, pelo prazo que você ou eu decidirmos.",
            "Você pode pedir a exclusão da conversa a qualquer momento pelo e-mail de contato.",
          ],
        },
        {
          title: "5. Seus direitos (LGPD)",
          body: [
            "Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade ou exclusão dos seus dados, além de revogar um consentimento.",
            `Os pedidos são feitos por e-mail para ${site.email}. Respondo em até 15 dias.`,
          ],
        },
        {
          title: "6. Segurança",
          body: [
            "O site é servido sob HTTPS. Não há armazenamento de senhas, cartões ou documentos.",
            "Nenhuma medida elimina totalmente o risco, por isso pedimos que você não envie dados sensíveis pela mensagem de contato.",
          ],
        },
        {
          title: "7. Menores de 18 anos",
          body: [
            "Não coletamos intencionalmente dados de pessoas menores de 18 anos. Se isso ocorrer, o material será excluído assim que formos avisados.",
          ],
        },
      ]}
    />
  );
}
