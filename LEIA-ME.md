# Loja de partituras — Hinário nº 5 para Piano

Mesmo estilo do site do fingerstyle (dourado e marrom), agora para vender as partituras de piano.
Cada hino custa **R$ 2,00**. Pedido e pagamento seguem o mesmo fluxo: WhatsApp + Pix, e você envia os PDFs.

## 1. Seus dados (arquivo `config.js`)
- `whatsapp`, `pix.chave` e `pix.nome` (já vieram do site anterior; confira).
- `precoAvulso`: 2 (valor de cada hino).
- `youtube`: já está com o link do canal (https://youtube.com/@digitahinospiano); deixe `""` para esconder os botões.

## 2. Hinos e prévias
**Qualquer hino de 1 a 480 pode ser pedido**, a R$ 2,00 cada. O hinário completo (um único PDF) também está à venda.
Os hinos que aparecem como cards com imagem (vitrine de prévias) são os listados em `partituras.js`.

Para incluir uma prévia nova na vitrine (no computador, com Python, poppler e Pillow):
```
python3 ferramentas/adicionar_hino.py "Hino_005.pdf" --autor "Compositor" --tom "Dó maior (-3 st)" --compasso 4/4 --bpm 60
```
Ele gera `img/previas/hino-005.jpg` (1ª página) e acrescenta a linha em `partituras.js`. Depois envie a pasta atualizada ao GitHub.
Também dá para fazer à mão: imagem em `img/previas/hino-NNN.jpg` + uma linha igual às existentes em `partituras.js`.

Os PDFs **não** ficam no site: são enviados ao cliente pelo WhatsApp depois do Pix.

## 3. Hinário completo (já à venda)
No `config.js`, bloco `completo`: `pronto: true` e `preco: 29.9` (R$ 29,90).
- Para mudar o valor, troque só o número em `preco`; a economia e o "compensa a partir de X hinos" se recalculam sozinhos.
- `paginas` e `previas` controlam o texto de páginas e as 4 imagens do card (capa, guia, índice e um hino), em `img/completo/`.
- Para tirar o completo do ar temporariamente, use `pronto: false` (volta a "Avise-me no lançamento").
- Se trocar o PDF (mais hinos, correções), atualize `paginas` e, se quiser, as imagens de prévia.
- O PDF do completo **não** fica no site: é enviado pelo WhatsApp depois do Pix.

## 4. Publicar de graça no GitHub Pages
1. Crie um repositório e envie **todos** os arquivos desta pasta (inclusive `.nojekyll` e `.well-known`).
2. Em **Settings → Pages**, escolha *Deploy from a branch* → `main` → `/ (root)`.
3. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## 5. Virar app Android (TWA) — opcional
Igual ao site anterior: gere o pacote em https://www.pwabuilder.com com o package name `com.digitahinos.piano5`
e cole o SHA-256 em `.well-known/assetlinks.json`. Esse arquivo precisa estar na raiz do domínio.

## 6. Atualizar
Troque os arquivos no repositório. Se mudar imagens ou estilos, aumente `VERSAO` em `sw.js`
(ex.: `piano5-v4`) para o celular baixar a versão nova. Mudanças em `config.js`, `hinos.js`, `partituras.js`
e `app.js` aparecem sem precisar mexer em `VERSAO`.
