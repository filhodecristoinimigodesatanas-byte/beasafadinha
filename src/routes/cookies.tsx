import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Política de Cookies — Bea Pereira 🔞" },
      {
        name: "description",
        content:
          "Quais tecnologias de armazenamento este site usa e como desativá-las. Rascunho pendente de revisão jurídica.",
      },
      { property: "og:title", content: "Política de Cookies — Bea Pereira 🔞" },
      {
        property: "og:description",
        content: "Tecnologias de armazenamento usadas neste site e como desativá-las.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Cookies,
});

function Cookies() {
  return (
    <LegalPage
      eyebrow="Documento · rascunho"
      title="Política de Cookies"
      updated="28 de dezembro de 2026"
      intro="Este site não usa cookies de publicidade nem de rastreamento de terceiros. Usa apenas armazenamento local do próprio navegador, para a confirmação de idade."
      sections={[
        {
          title: "1. O que é armazenado",
          body: [
            "Uma marca de sessão informa que você já viu a abertura e já confirmou sua idade. Ela existe para o aviso não reaparecer a cada página.",
            "Essa marca não contém nome, e-mail, localização ou qualquer dado pessoal.",
          ],
        },
        {
          title: "2. Duração",
          body: [
            "A marca é do tipo sessão: é apagada automaticamente quando você fecha a aba ou a janela do navegador.",
          ],
        },
        {
          title: "3. Como desativar",
          body: [
            "Você pode bloquear ou limpar o armazenamento do navegador nas configurações do seu dispositivo. O caminho costuma ser: Configurações → Privacidade → Cookies e dados do site.",
            "Sem essa marca, o aviso de idade volta a ser exibido a cada carregamento de página. O acesso ao site continua funcionando normalmente.",
          ],
        },
        {
          title: "4. Cookies de terceiros",
          body: [
            "Não instalamos cookies de anunciantes, redes sociais ou empresas de análise neste site.",
            "Se um recurso externo for adicionado no futuro, esta página será atualizada antes da ativação.",
          ],
        },
      ]}
    />
  );
}
