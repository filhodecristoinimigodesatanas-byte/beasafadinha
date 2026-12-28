import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de Uso — Bea Pereira 🔞" },
      {
        name: "description",
        content: "Condições de uso do site de Bea Pereira. Rascunho pendente de revisão jurídica.",
      },
      { property: "og:title", content: "Termos de Uso — Bea Pereira 🔞" },
      {
        property: "og:description",
        content: "Condições de uso do site. Rascunho pendente de revisão jurídica.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Termos,
});

function Termos() {
  return (
    <LegalPage
      eyebrow="Documento · rascunho"
      title="Termos de Uso"
      updated="28 de dezembro de 2026"
      intro="Estas condições regulam o acesso ao site da modelo Bea Pereira. Ao navegar, você declara ter 18 anos ou mais e concorda com o que está escrito aqui."
      sections={[
        {
          title: "1. Quem pode usar o site",
          body: [
            "O conteúdo é destinado exclusivamente a pessoas maiores de 18 anos. A confirmação de idade na entrada é uma declaração sua e vale para a sessão de navegação.",
            "Menores de 18 anos não devem acessar o site. Se você identificar acesso de um menor, use o canal de contato para avisar.",
          ],
        },
        {
          title: "2. O que este site oferece",
          body: [
            "Este site apresenta o trabalho fotográfico, reúne informações sobre as coleções e permite entrar em contato diretamente com a autora.",
            "A venda e a entrega do material completo acontecem em outros canais, combinados caso a caso. Este site não processa pagamentos.",
          ],
        },
        {
          title: "3. Propriedade intelectual",
          body: [
            "Todas as fotografias, textos e elementos visuais pertencem a Bea Pereira ou foram usados sob autorização expressa dos envolvidos.",
            "É proibido reproduzir, redistribuir, vender ou publicar em outro local qualquer imagem do site sem autorização escrita e prévia.",
          ],
        },
        {
          title: "4. Conduta do visitante",
          body: [
            "Não é permitido tentar acessar áreas restritas, interferir no funcionamento do site, coletar dados de outros usuários ou usar o contato para assédio, spam ou revenda.",
            "O descumprimento destas regras pode levar ao bloqueio do acesso, sem aviso prévio.",
          ],
        },
        {
          title: "5. Conteúdo de terceiros",
          body: [
            "Os links para outras plataformas levam a serviços independentes. Ao clicar, você passa a seguir as regras e a política de privacidade daquele serviço.",
            "Não controlamos o conteúdo nem o funcionamento desses serviços.",
          ],
        },
        {
          title: "6. Limitação de responsabilidade",
          body: [
            "O site é oferecido como está. Não garantimos disponibilidade ininterrupta nem que o serviço atenderá a todas as expectativas do visitante.",
            "Na medida permitida pela lei brasileira, a responsabilidade por danos indiretos fica limitada.",
          ],
        },
        {
          title: "7. Alterações destes termos",
          body: [
            "Estes termos podem ser atualizados a qualquer momento. A versão vigente é sempre a publicada nesta página, com a data da última atualização.",
          ],
        },
        {
          title: "8. Foro",
          body: [
            "Fica eleito o foro da comarca de São Paulo, Estado de São Paulo, para dirimir controvérsias relacionadas a estes termos, salvo disposição legal em contrário.",
          ],
        },
      ]}
    />
  );
}
