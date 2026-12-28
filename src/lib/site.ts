/*
 * Conteúdo do site em um só lugar: nome, textos, coleções e links.
 * Trocar o nome ou os canais aqui atualiza o site inteiro.
 */

export type Collection = {
  slug: string;
  title: string;
  description: string;
  photos: number;
  /** Campo de cor da capa. Troque por uma foto real no campo `image`. */
  tone: string;
  /** Caminho da foto. Deixe vazio ("") para manter a capa em campo de cor. */
  image: string;
};

export type Channel = {
  label: string;
  href: string;
  note: string;
};

export const site = {
  name: "Bea Pereira",
  mark: "Bea Pereira 🔞",
  role: "Modelo fotográfica",
  city: "São Paulo, Brasil",
  tagline: "Fotografia autoral, editorial e intimista.",
  intro:
    "Um espaço próprio para reunir meu trabalho: ensaios editoriais, retratos em luz baixa e bastidores das produções. Tudo produzido com direção, roteiro e cuidado — e somente para quem tem 18 anos ou mais.",

  email: "contato@beapereira.com.br",

  channels: [
    {
      label: "Instagram",
      href: "https://instagram.com/seu-usuario",
      note: "Rotina, bastidores e prévias.",
    },
    {
      label: "X",
      href: "https://x.com/seu-usuario",
      note: "Avisos de novas produções.",
    },
    {
      label: "Telegram",
      href: "https://t.me/seu-usuario",
      note: "Canal direto, sem intermediários.",
    },
    {
      label: "Página exclusiva",
      href: "https://exemplo.com/seu-perfil",
      note: "Onde ficam os ensaios completos.",
    },
  ] satisfies Channel[],

  questions: [
    {
      prompt: "Você gosta de conteúdos exclusivos?",
      yes: "Sim, é o que procuro",
      no: "Gosto de descobrir aos poucos",
    },
    {
      prompt: "Quer ver fotografias que não estão disponíveis publicamente?",
      yes: "Quero muito",
      no: "Tenho curiosidade",
    },
    {
      prompt: "Está procurando conteúdos especiais em um só lugar?",
      yes: "É exatamente isso",
      no: "Ainda estou conhecendo",
    },
    {
      prompt: "Gostaria de desbloquear uma coleção exclusiva?",
      yes: "Sim, quero ver",
      no: "Prefiro falar antes",
    },
  ],

  collections: [
    {
      slug: "luz-de-inverno",
      title: "Luz de Inverno",
      description:
        "Retratos em janela, pele nua de maquiagem e a luz fria da manhã. A série mais silenciosa do acervo.",
      photos: 18,
      tone: "linear-gradient(160deg, oklch(0.44 0.07 250) 0%, oklch(0.16 0.022 250) 58%, oklch(0.34 0.11 20) 100%)",
      image: "",
    },
    {
      slug: "seda-e-sombra",
      title: "Seda e Sombra",
      description:
        "Tecido, contraluz e sombras longas. Um estudo sobre o que aparece e o que fica escondido.",
      photos: 24,
      tone: "linear-gradient(150deg, oklch(0.30 0.06 300) 0%, oklch(0.13 0.016 20) 55%, oklch(0.48 0.17 25) 100%)",
      image: "",
    },
    {
      slug: "vinho",
      title: "Vinho",
      description:
        "A produção com a paleta que dá tom ao site: vermelho profundo, cetim e muito contraste.",
      photos: 21,
      tone: "linear-gradient(155deg, oklch(0.34 0.15 12) 0%, oklch(0.14 0.02 15) 58%, oklch(0.56 0.22 22) 100%)",
      image: "",
    },
    {
      slug: "noir-urbano",
      title: "Noir Urbano",
      description:
        "Rua, neon e madrugada. Fotografias feitas entre um deslocamento e outro pela cidade.",
      photos: 16,
      tone: "linear-gradient(160deg, oklch(0.22 0.04 260) 0%, oklch(0.11 0.012 20) 52%, oklch(0.40 0.14 15) 100%)",
      image: "",
    },
    {
      slug: "bastidores",
      title: "Bastidores",
      description:
        "O processo: preparação, conversa com a equipe, os takes que não entraram na seleção final.",
      photos: 30,
      tone: "linear-gradient(150deg, oklch(0.32 0.07 60) 0%, oklch(0.14 0.018 20) 58%, oklch(0.44 0.13 30) 100%)",
      image: "",
    },
    {
      slug: "retratos-em-vermelho",
      title: "Retratos em Vermelho",
      description:
        "Close no rosto, boca, olhar. A série mais direta do acervo, sem cenário e sem artifício.",
      photos: 12,
      tone: "linear-gradient(165deg, oklch(0.52 0.21 25) 0%, oklch(0.16 0.026 18) 62%, oklch(0.32 0.13 12) 100%)",
      image: "",
    },
  ] satisfies Collection[],
};

export const steps = [
  {
    title: "Confirme sua idade",
    text: "Uma declaração simples na entrada. Nada de documento, CPF ou selfie neste site.",
  },
  {
    title: "Conheça o trabalho",
    text: "Navegue pelas coleções e pelos bastidores para entender o tipo de produção que faço.",
  },
  {
    title: "Fale comigo",
    text: "Envie o que você procura: ensaio, parceria editorial ou acesso a uma coleção.",
  },
  {
    title: "Combine o acesso",
    text: "A gente alinha condições e eu envio o link do material escolhido, sem intermediários.",
  },
];
