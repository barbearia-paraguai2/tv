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
