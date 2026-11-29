# Loja de partituras — Hinário nº 5 para Piano

Mesmo estilo do site do fingerstyle (dourado e marrom), agora para vender as partituras de piano.
Cada hino custa **R$ 2,00**. Pedido e pagamento seguem o mesmo fluxo: WhatsApp + Pix, e você envia os PDFs.

## 1. Seus dados (arquivo `config.js`)
- `whatsapp`, `pix.chave` e `pix.nome` (já vieram do site anterior; confira).
- `precoAvulso`: 2 (valor de cada hino).
- `youtube`: já está com o link do canal (https://youtube.com/@digitahinospiano); deixe `""` para esconder os botões.

## 2. Hinos e prévias
**Qualquer hino de 1 a 480 pode ser pedido**, a R$ 2,00 cada. Só o hinário completo ainda não está à venda.
Os hinos que aparecem como cards com imagem (vitrine de prévias) são os listados em `partituras.js`.

Para incluir uma prévia nova na vitrine (no computador, com Python, poppler e Pillow):
```
python3 ferramentas/adicionar_hino.py "Hino_005.pdf" --autor "Compositor" --tom "Dó maior (-3 st)" --compasso 4/4 --bpm 60
```
Ele gera `img/previas/hino-005.jpg` (1ª página) e acrescenta a linha em `partituras.js`. Depois envie a pasta atualizada ao GitHub.
Também dá para fazer à mão: imagem em `img/previas/hino-NNN.jpg` + uma linha igual às existentes em `partituras.js`.

Os PDFs **não** ficam no site: são enviados ao cliente pelo WhatsApp depois do Pix.

## 3. Hinário completo (já preparado)
No `config.js`, bloco `completo`:
- Hoje: `pronto: false` e `preco: null` → o card mostra **"Em produção"**, **"Valor em breve"** e o botão "Avise-me no lançamento" (abre o WhatsApp).
- Quando terminar: ponha o valor em `preco` (ex.: `99.9`) e troque `pronto` para `true`.
  O card vira **"Melhor valor"**, mostra o preço, a economia frente aos avulsos e o botão "Quero o hinário completo".
- Se quiser divulgar o valor antes de vender, ponha só o `preco` e deixe `pronto: false`.

## 4. Publicar de graça no GitHub Pages
1. Crie um repositório e envie **todos** os arquivos desta pasta (inclusive `.nojekyll` e `.well-known`).
2. Em **Settings → Pages**, escolha *Deploy from a branch* → `main` → `/ (root)`.
3. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## 5. Virar app Android (TWA) — opcional
Igual ao site anterior: gere o pacote em https://www.pwabuilder.com com o package name `com.digitahinos.piano5`
e cole o SHA-256 em `.well-known/assetlinks.json`. Esse arquivo precisa estar na raiz do domínio.

## 6. Atualizar
Troque os arquivos no repositório. Se mudar imagens ou estilos, aumente `VERSAO` em `sw.js`
(ex.: `piano5-v3`) para o celular baixar a versão nova. Mudanças em `config.js`, `hinos.js`, `partituras.js`
e `app.js` aparecem sem precisar mexer em `VERSAO`.
