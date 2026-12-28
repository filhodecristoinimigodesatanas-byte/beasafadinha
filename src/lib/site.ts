/*
 * Conteúdo do site em um só lugar: nome, textos e fotos.
 * Trocar o nome ou adicionar uma foto aqui atualiza o site inteiro.
 */

export type Photo = {
  /** Caminho ou endereço da foto. */
  src: string;
  /** Descrição da foto para quem usa leitor de tela. */
  alt: string;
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
  photos: Photo[];
};

export const site: Site = {
  name: "Bea Pereira",
  mark: "Bea Pereira",
  role: "Fotografia floral",
  city: "São Paulo, Brasil",
  tagline: "Rosas em foco.",
  intro:
    "A beleza das rosas da minha horta em fotografias: pétalas, cores e detalhes vistos de perto. Um espaço dedicado às flores e à venda de fotografias florais.",
  email: "contato@beapereira.com.br",
  photos: [],
};
