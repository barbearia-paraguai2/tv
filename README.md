# TV de anúncios - Barbearia do Paraguai

Rodízio de conteúdo (promoções, serviços, artes e vídeos) para a TV em pé do salão.

- `index.html`: o player. Desenha tudo em 1080 x 1920 e troca os slides sozinho.
- `conteudo.js`: a lista do que passa, na ordem, com o tempo de cada item.
- `artes/`: imagens e vídeos em pé. Pedir as artes em 2160 x 3840; a versão de 1080 x 1920 sai dela.

## Como abrir

- Celular ou computador: `https://barbearia-paraguai2.github.io/tv/`
- TV do salão: `https://barbearia-paraguai2.github.io/tv/2`
- A TV não gira a imagem sozinha: o player deita o conteúdo no sentido em que ela está
  pendurada (`GIRO_DA_TV` no `index.html`: `'2'` = girada no anti-horário; `'1'` = no horário,
  logo na esquerda). Qualquer endereço com `?giro` (até o `/tv/1` do teste de 09/12) e o
  navegador de TV Samsung usam esse giro, para nenhum endereço antigo deixar a tela de ponta-cabeça.

## Quando algo falha na TV

- Arte ou vídeo que falha (não carregou, o navegador recusou tocar) sai do rodízio só por um tempo
  (20 s, 1 min, 2 min, depois 5 min) e volta sozinho. O OK do controle faz tentar de novo na hora.
- Com a TV desligada e o navegador aberto, o navegador recusa tocar vídeo sem som. Até 22/12 o
  player tirava o vídeo de vez nessa hora e ele só voltava recarregando a página.
- TV religada depois de minutos ou horas: as telas são montadas de novo, do zero, assim que o
  site responde (a internet demora a voltar depois de religar).
- Enquanto algo está falhando aparece uma linha pequena no pé da tela, por exemplo
  `p3 | 4 video 2x nao comecou` (player 3, tela 4, 2 falhas seguidas). Uma foto dela diz o que houve.
- Nesta TV (Samsung 2023) o vídeo é baixado da internet a cada vez que toca, e só o tempo do vídeo
  andando prova que ele toca: o navegador pode avisar "tocando" com o vídeo parado.
- TV que liga antes de a internet conectar: o player tenta de novo a cada 5 s.

## Como a TV pega as mudanças

- `conteudo.js`: a TV confere a cada 2 minutos e troca as telas no lugar, sem recarregar.
- `index.html`: a TV só recarrega sozinha quando está fora da tela cheia (recarregar faz a barra
  do navegador aparecer, até alguém apertar OK).
- Mudança no player que a TV precisa pegar já: subir `PLAYER` no `index.html` e `PLAYER_MINIMO`
  no `conteudo.js` para o mesmo número. A TV recarrega até em tela cheia (no máximo uma vez a
  cada 15 minutos) e alguém precisa apertar OK depois, para a barra sumir.
