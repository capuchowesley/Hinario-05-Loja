#!/usr/bin/env python3
"""
Adiciona (ou atualiza) um hino na loja:
  1. gera a prévia (1ª página do PDF) em img/previas/hino-NNN.jpg
  2. grava/atualiza a linha do hino em partituras.js

Uso (na pasta do site):
  python3 ferramentas/adicionar_hino.py "Hino_005.pdf" \
      --autor "Nome do compositor" --tom "Dó maior (-3 st)" --compasso 4/4 --bpm 56

O número do hino é lido do nome do arquivo (ex.: Hino_005 -> 5); use --n para forçar.
O número de páginas vem do próprio PDF. Precisa de poppler (pdftoppm/pdfinfo) e Pillow.
Os PDFs NÃO vão para o site: eles são enviados ao cliente pelo WhatsApp.
"""
import argparse, io, json, os, re, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARQ = os.path.join(RAIZ, "partituras.js")
PREVIAS = os.path.join(RAIZ, "img", "previas")


def paginas(pdf):
    out = subprocess.run(["pdfinfo", pdf], capture_output=True, text=True, check=True).stdout
    return int(re.search(r"^Pages:\s+(\d+)", out, re.M).group(1))


def previa(pdf, n):
    from PIL import Image
    png = subprocess.run(
        ["pdftoppm", "-r", "130", "-png", "-f", "1", "-l", "1", "-singlefile", pdf],
        capture_output=True, check=True).stdout
    im = Image.open(io.BytesIO(png)).convert("RGB")
    w, h = im.size
    # recorta só a folha (tira a margem branca e o rodapé da página A4)
    im = im.crop((int(w * .022), int(h * .072), int(w * .980), int(h * .835)))
    im = im.resize((1100, round(1100 * im.size[1] / im.size[0])))
    os.makedirs(PREVIAS, exist_ok=True)
    dest = os.path.join(PREVIAS, "hino-%03d.jpg" % n)
    im.save(dest, quality=82, optimize=True, progressive=True)
    return dest


def ler():
    if not os.path.exists(ARQ):
        return []
    t = open(ARQ, encoding="utf-8").read()
    return json.loads(t[t.index("["): t.rindex("]") + 1])


def gravar(lista):
    lista.sort(key=lambda x: x["n"])
    linhas = ",\n".join("  " + json.dumps(x, ensure_ascii=False) for x in lista)
    open(ARQ, "w", encoding="utf-8").write(
        "/* Hinos COM PRÉVIA na vitrine (qualquer hino de 1 a 480 pode ser pedido, com ou sem prévia).\n"
        "   Para incluir uma prévia nova, use ferramentas/adicionar_hino.py (ou acrescente uma linha igual às abaixo\n"
        "   e coloque a imagem em img/previas/hino-NNN.jpg). */\n"
        "window.PARTITURAS = [\n" + linhas + "\n];\n")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pdf")
    ap.add_argument("--n", type=int)
    ap.add_argument("--autor", default="")
    ap.add_argument("--tom", default="Dó maior")
    ap.add_argument("--compasso", required=True)
    ap.add_argument("--bpm", type=int, required=True)
    a = ap.parse_args()

    n = a.n
    if n is None:
        m = re.search(r"(\d{1,3})", os.path.basename(a.pdf))
        if not m:
            sys.exit("Não achei o número do hino no nome do arquivo; use --n.")
        n = int(m.group(1))

    reg = {"n": n, "autor": a.autor, "tom": a.tom, "compasso": a.compasso, "bpm": a.bpm, "pags": paginas(a.pdf)}
    lista = [x for x in ler() if x["n"] != n] + [reg]
    dest = previa(a.pdf, n)
    gravar(lista)
    print("Hino %03d gravado (%d páginas). Prévia: %s" % (n, reg["pags"], os.path.relpath(dest, RAIZ)))
    print("Total disponível agora: %d hinos." % len(lista))
    print("Lembrete: suba a pasta atualizada no GitHub e aumente VERSAO em sw.js se mudou imagens/estilos.")


if __name__ == "__main__":
    main()
