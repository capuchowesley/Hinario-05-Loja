# Loja de partituras — Hinário nº 5 para Piano

Mesmo estilo do site do fingerstyle (dourado e marrom), agora para vender as partituras de piano.
Cada hino custa **R$ 2,00**. Pedido e pagamento seguem o mesmo fluxo: WhatsApp + Pix, e você envia os PDFs.

## 1. Seus dados (arquivo `config.js`)
- `whatsapp`, `pix.chave` e `pix.nome` (já vieram do site anterior; confira).
- `precoAvulso`: 2 (valor de cada hino).
- `youtube`: cole o link do canal para aparecerem os botões do canal (vazio = escondido).

## 2. Lançar um hino novo (a cada vídeo que sair)
Só os hinos listados em `partituras.js` ficam à venda. Os demais aparecem na busca como "em breve".

**Jeito fácil** (no computador, com Python, poppler e Pillow):
```
python3 ferramentas/adicionar_hino.py "Hino_005.pdf" --autor "Compositor" --tom "Dó maior (-3 st)" --compasso 4/4 --bpm 60
```
Ele gera a prévia (1ª página) em `img/previas/hino-005.jpg` e acrescenta a linha em `partituras.js`.
Depois é só enviar a pasta atualizada para o GitHub.

**Jeito manual:** coloque a imagem da 1ª página em `img/previas/hino-NNN.jpg` e acrescente uma linha igual às que já existem em `partituras.js`.

Os PDFs **não** ficam no site: eles são enviados ao cliente pelo WhatsApp depois do Pix.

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
(ex.: `piano5-v2`) para o celular baixar a versão nova. Mudanças em `config.js`, `hinos.js`, `partituras.js`
e `app.js` aparecem sem precisar mexer em `VERSAO`.
