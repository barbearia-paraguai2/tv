// Rodizio da TV. A ordem dos itens e a ordem na tela.
// A TV confere este arquivo a cada 2 minutos e troca as telas sozinha quando ele muda (sem recarregar).
//
// Tipos:
//   capa    -> { pequeno, meio, grande, subtitulo }
//   cartaz  -> { selo, titulo, linhas: [..], destaque, rodape, tema }
//   lista   -> { titulo, itens: [..], rodape, tema }
//   servico -> { foto, lema: [..], titulo1, titulo2, chamada1, chamada2, fotoApoio, legendas: [..],
//                beneficios: [..], cta, contatoRotulo, contato }   anuncio de um servico, com textos nitidos
//   imagem  -> { arquivo, arquivoGrande }   arte pronta em pe: 1080 x 1920 e, se tiver, a mesma em 2160 x 3840
//   video   -> { arquivo, arquivoGiro2 }   video em pe, sem som (toca ate o fim; segundos = limite).
//              arquivoGiro2 = o mesmo video ja girado 90 graus no sentido horario: a TV em pe
//              (endereco /tv/2) nao gira video sozinha e, sem ele, o video aparece de lado.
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
    segundos: 6,
    ativo: false
  },
  {
    // Arte da cliente. O player usa a grande so quando a tela desenha em 4K
    tipo: "imagem",
    arquivo: "artes/protese-capilar.jpg",
    arquivoGrande: "artes/protese-capilar-4k.jpg",
    segundos: 10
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
    // Paraguai Midia: convite para anunciar na TV
    tipo: "imagem",
    arquivo: "artes/paraguai-midia.jpg",
    arquivoGrande: "artes/paraguai-midia-4k.jpg",
    segundos: 10
  },
  {
    // Parceiro: Coonecta (protecao veicular). Video em pe 720x1280, 15 s, sem som. Entrou em 21/12.
    // 22/12: a TV tinha tirado o video do rodizio sozinha; esta linha faz ela montar as telas de novo.
    tipo: "video",
    arquivo: "artes/coonecta-protecao-veicular.mp4",
    arquivoGiro2: "artes/coonecta-protecao-veicular-giro2.mp4",
    // O video tem 15 s e a tela troca quando ele termina. Os 20 s sao so o limite, com folga
    // para um comeco lento nao cortar o fim do anuncio.
    segundos: 20
  },
  {
    tipo: "imagem",
    arquivo: "artes/exemplo-arte.svg",
    segundos: 8,
    ativo: false
  },
  {
    tipo: "cartaz",
    tema: "claro",
    selo: "Espaço do parceiro",
    titulo: "Seu anúncio aqui",
    linhas: ["Anuncie para quem passa", "pela barbearia todos os dias"],
    destaque: "Fale com a gente",
    rodape: "Exemplo de anúncio de parceiro",
    segundos: 9
  },
  {
    tipo: "cartaz",
    selo: "Funcionamento",
    titulo: "Segunda a sábado",
    destaque: "7h30 às 18h",
    segundos: 7
  }
];

// --- Player minimo ---
// Numero minimo do player (var PLAYER no index.html). A TV que estiver rodando um player mais
// antigo reabre a pagina sozinha para pegar o novo, mesmo em tela cheia. Reabrir tira a TV da
// tela cheia: a barra do navegador aparece ate alguem apertar OK no controle.
var PLAYER_MINIMO = 3;

// Os players anteriores ao 2 nao tem numero nem conhecem o PLAYER_MINIMO (e tiravam do rodizio,
// de vez, o video que falhasse uma unica vez). Este trecho faz o pedido por eles, com o que eles
// ja tem para reabrir a pagina. No player 2 em diante ele nao faz nada. Quem acabou de reabrir e
// continua antigo (o site ainda entregou a pagina velha) espera 15 minutos antes de tentar de novo.
(function() {
  if (typeof window === 'undefined' || typeof PLAYER !== 'undefined' || typeof recarregar === 'undefined') return;
  var r = Number((/[?&]r=(\d+)/.exec(location.search || '') || [])[1]) || 0;
  var falta = 15 * 60 * 1000 - (Date.now() - r);
  setTimeout(function() {
    emTelaCheia = function() { return false; };
    recarregar = true;
  }, falta > 0 ? falta : 0);
})();
