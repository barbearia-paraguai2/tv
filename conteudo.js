// Rodizio da TV. A ordem dos itens e a ordem na tela.
//
// Tipos:
//   capa    -> { pequeno, meio, grande, subtitulo }
//   cartaz  -> { selo, titulo, linhas: [..], destaque, rodape, tema }
//   lista   -> { titulo, itens: [..], rodape, tema }
//   servico -> { foto, lema: [..], titulo1, titulo2, chamada1, chamada2, fotoApoio, legendas: [..],
//                beneficios: [..], cta, contatoRotulo, contato }   anuncio de um servico, com textos nitidos
//   imagem  -> { arquivo, arquivoGrande }   arte pronta em pe: 1080 x 1920 e, se tiver, a mesma em 2160 x 3840
//   video   -> { arquivo }   video em pe, sem som (toca ate o fim)
//
// Em qualquer item: segundos (tempo na tela, padrao 8), tema ("noite", "ouro" ou "claro")
// e ativo: false para tirar do rodizio sem apagar.

var MARCA = "Barbearia do Paraguai";

var CONTEUDO = [
  {
    tipo: "capa",
    pequeno: "Barbearia",
    meio: "do",
    grande: "Paraguai",
    subtitulo: "Seja bem-vindo",
    segundos: 6
  },
  {
    // Arte da cliente. O player usa a grande so quando a tela desenha em 4K
    tipo: "imagem",
    arquivo: "artes/protese-capilar.jpg",
    arquivoGrande: "artes/protese-capilar-4k.jpg",
    segundos: 12
  },
  {
    tipo: "cartaz",
    tema: "ouro",
    selo: "Promoção",
    titulo: "Corte + Barba",
    linhas: ["Faça os dois no mesmo dia", "e ganhe a sobrancelha"],
    destaque: "Só esta semana",
    rodape: "Exemplo: aqui entra a promoção de vocês",
    segundos: 9
  },
  {
    tipo: "lista",
    titulo: "Serviços",
    itens: [
      "Corte Navalhado",
      "Corte Degradê",
      "Corte Social",
      "Barba",
      "Barba Modelada",
      "Sobrancelha",
      "Pézinho",
      "Nevou",
      "Luzes",
      "Lavar e Hidratar"
    ],
    segundos: 10
  },
  {
    // Mesma oferta da arte da cliente, redesenhada pelo player. Fora do rodizio: ela preferiu a arte.
    tipo: "servico",
    foto: "artes/protese-homem.jpg",
    lema: ["Confiança se vê", "no espelho"],
    titulo1: "Prótese",
    titulo2: "Capilar",
    chamada1: "Cabelo novo,",
    chamada2: "autoestima de volta!",
    fotoApoio: "artes/protese-antes-depois.jpg",
    legendas: ["Antes", "Depois"],
    beneficios: ["Resultado natural", "Procedimento seguro", "Aplicação rápida", "Mais confiança"],
    cta: "Agende seu horário!",
    contatoRotulo: "WhatsApp",
    contato: "43 99692-8288",
    segundos: 12,
    ativo: false
  },
  {
    tipo: "imagem",
    arquivo: "artes/exemplo-arte.svg",
    segundos: 8
  },
  {
    tipo: "cartaz",
    tema: "claro",
    selo: "Espaço do parceiro",
    titulo: "Seu negócio aqui",
    linhas: ["Anuncie para quem passa", "pela barbearia todos os dias"],
    destaque: "Fale com a gente",
    rodape: "Exemplo de anúncio de parceiro",
    segundos: 9
  },
  {
    tipo: "cartaz",
    selo: "Funcionamento",
    titulo: "Segunda a sábado",
    destaque: "7h às 19h",
    segundos: 7
  }
];
