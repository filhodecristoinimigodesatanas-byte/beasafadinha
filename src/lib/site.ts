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
  /** Marca usada na entrada de idade, hoje fora do ar. */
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
  role: "Modelo fotográfica",
  city: "São Paulo, Brasil",
  tagline: "Fotografia autoral e editorial.",
  intro:
    "Um espaço próprio para reunir meu trabalho: ensaios editoriais, retratos e bastidores das produções. Tudo feito com direção, roteiro e cuidado.",
  email: "contato@beapereira.com.br",
  photos: [],
};
