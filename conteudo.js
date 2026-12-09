// Rodizio da TV. A ordem dos itens e a ordem na tela.
//
// Tipos:
//   capa    -> { pequeno, meio, grande, subtitulo }
//   cartaz  -> { selo, titulo, linhas: [..], destaque, rodape, tema }
//   lista   -> { titulo, itens: [..], rodape, tema }
//   imagem  -> { arquivo }   arte pronta em pe, 1080 x 1920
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
    tipo: "imagem",
    arquivo: "artes/protese-capilar.jpg",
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
