/*
 * Conteúdo do site em um só lugar: nome, textos, preço e fotos.
 * Trocar o nome, o preço ou adicionar uma foto aqui atualiza o site inteiro.
 */

import florCover from "@/assets/flor-rosinha.png.asset.json";

export type Photo = {
  /** Caminho ou endereço da foto. */
  src: string;
  /** Descrição da foto para quem usa leitor de tela. */
  alt: string;
};

export type Price = {
  /** Valor da venda, sempre com duas casas decimais. */
  value: string;
  /** Moeda da venda. */
  currency: string;
  /** Como o preço aparece na tela. */
  label: string;
};

export type SubscriptionPlan = {
  /** Identificador do preço recorrente no provedor de pagamentos. */
  priceId: string;
  value: string;
  currency: string;
  label: string;
  /** Como o intervalo aparece na tela. */
  interval: string;
};

export type Site = {
  name: string;
  /** Nome usado na identidade do site. */
  mark: string;
  role: string;
  city: string;
  tagline: string;
  intro: string;
  email: string;
  price: Price;
  /** Identificador do preço no provedor de pagamentos. */
  priceId: string;
  subscription: SubscriptionPlan;
  /** Imagem de capa do pacote de fotografias. */
  cover: Photo;
  photos: Photo[];
};

export const site: Site = {
  name: "Bea Pereira",
  mark: "Bea Pereira",
  role: "Fotografia floral",
  city: "São Paulo, Brasil",
  tagline: "Rosas em foco.",
  intro:
    "a beleza da minha rosinha esta onde seus olhos podem ver, mais seus olhos so podem ver se pagar\narte estimada em valores que compensa a arte ",
  email: "contato@beapereira.com.br",
  price: {
    value: "50.00",
    currency: "BRL",
    label: "R$ 50,00",
  },
  priceId: "pacote_fotografias_florais_unico",
  subscription: {
    priceId: "assinatura_fotografias_mensal",
    value: "29.00",
    currency: "BRL",
    label: "R$ 29,00",
    interval: "por mês",
  },
  cover: {
    src: florCover.url,
    alt: "Flor rosa em destaque, capa do pacote de fotografias",
  },
  photos: [],
};
