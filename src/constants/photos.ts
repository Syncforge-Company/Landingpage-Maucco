export const photos = {
  encontroDasAguas: {
    src: "/amazonas/encontro-das-aguas.jpg",
    alt: "Vista aérea do Encontro das Águas dos rios Negro e Solimões, em Manaus, no Amazonas",
    caption: "Encontro das Águas",
    author: "Immelman284",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Meeting_of_waters_from_the_air_manaus_brazil.JPG",
  },
  anavilhanas: {
    src: "/amazonas/anavilhanas.jpg",
    alt: "Floresta às margens do Rio Negro no Parque Nacional de Anavilhanas, no Amazonas",
    caption: "Anavilhanas",
    author: "Karen Mohrstedt Badin",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Arquip%C3%A9lago_de_Anavilhanas_12.jpg",
  },
  ponteRioNegro: {
    src: "/amazonas/ponte-rio-negro.jpg",
    alt: "Ponte Rio Negro sobre as águas do rio, em Manaus, no Amazonas",
    caption: "Ponte Rio Negro",
    author: "Ivo Brasil",
    license: "CC0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Rio_Negro_Bridge,_Brazil.jpg",
  },
  justica: {
    src: "/assets/servicos/licenciamento-ambiental.jpg",
    alt: "Estátua da Justiça segurando uma balança",
    caption: "Estátua da Justiça",
    author: "Tingey Injury Law Firm",
    license: "Unsplash License",
    sourceUrl: "https://unsplash.com/photos/yCdPU73kGSc",
  },
  coletaSeletiva: {
    src: "/assets/servicos/plano-residuos-pgrs.jpg",
    alt: "Lixeiras de coleta seletiva amarela, azul, vermelha e verde",
    caption: "Lixeiras de coleta seletiva",
    author: "Pawel Czerwinski",
    license: "Unsplash License",
    sourceUrl: "https://unsplash.com/photos/RkIsyD_AVvc",
  },
  analiseTecnica: {
    src: "/assets/servicos/laudos-tecnicos.jpg",
    alt: "Equipe analisando gráficos e documentos sobre uma mesa",
    caption: "Análise de documentos",
    author: "Vitaly Gariev",
    license: "Unsplash License",
    sourceUrl: "https://unsplash.com/photos/3-gj1U72tiQ",
  },
  treinamento: {
    src: "/assets/servicos/treinamentos.jpg",
    alt: "Instrutor apresentando um plano no quadro branco para a equipe",
    caption: "Treinamento de equipe",
    author: "Vitaly Gariev",
    license: "Unsplash License",
    sourceUrl: "https://unsplash.com/photos/rgKX4o2xSqI",
  },
  energiaSolar: {
    src: "/assets/servicos/praticas-esg.jpg",
    alt: "Vista aérea de painéis solares em um campo verde",
    caption: "Painéis solares",
    author: "Andreas Gücklhorn",
    license: "Unsplash License",
    sourceUrl: "https://unsplash.com/photos/Ilpf2eUPpUE",
  },
  plantaTecnica: {
    src: "/assets/servicos/elaboracao-projetos.jpg",
    alt: "Plantas técnicas com lápis, régua e materiais de desenho",
    caption: "Plantas técnicas",
    author: "Lucas Kepner",
    license: "Unsplash License",
    sourceUrl: "https://unsplash.com/photos/Yn8D5B8C-eY",
  },
} as const;

export type Photo = (typeof photos)[keyof typeof photos];
