"""Importa as fotos de rompimento dos CPs de tração para o site.

Lê  Ensaio de Tração/<pasta do CP>/TRnn-<cond>.png   (foto do CP rompido, com escala)
Grava Site/assets/tracao/fotos/TRnn.jpg (ampliação) e TRnn-mini.jpg (miniatura da tabela)
      Site/dados/tracao-fotos.js (window.FOTOS_TRACAO = {TRnn: {src, mini, arquivo}})

Separado de importar_tracao.py para poder rodar sem reprocessar os dados dos ensaios.

Uso (na pasta "Dados obtidos"):
    python3 Site/ferramentas/importar_tracao_fotos.py
"""
import glob
import json
import os
import re
import time

from PIL import Image

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PASTA = os.path.join(RAIZ, 'Ensaio de Tração')
DEST = os.path.join(RAIZ, 'Site', 'assets', 'tracao', 'fotos')
SAIDA = os.path.join(RAIZ, 'Site', 'dados', 'tracao-fotos.js')
LARGURA = 1800        # px da ampliação
MINI = (220, 180)     # caixa da miniatura (recorte central, proporção da célula)
EXT = ('.png', '.jpg', '.jpeg', '.tif', '.tiff', '.webp')


def main():
    versao = int(time.time())
    os.makedirs(DEST, exist_ok=True)
    for f in glob.glob(os.path.join(DEST, '*.jpg')):
        os.remove(f)
    fotos, avisos = {}, []
    for p in sorted(glob.glob(os.path.join(PASTA, '*', '*'))):
        nome = os.path.basename(p)
        if os.path.splitext(nome)[1].lower() not in EXT:
            continue
        m = re.match(r'TR\s*(\d+)', nome, re.I)
        if not m:
            avisos.append(f'{nome}: não identifiquei o CP pelo nome; ignorada.')
            continue
        cp = f'TR{int(m.group(1)):02d}'
        if cp in fotos:
            avisos.append(f'{cp}: mais de uma foto ({fotos[cp]["arquivo"]} e {nome}); mantida a primeira.')
            continue
        im = Image.open(p).convert('RGB')
        big = im.copy()
        if big.width > LARGURA:
            big = big.resize((LARGURA, round(big.height * LARGURA / big.width)), Image.LANCZOS)
        big.save(os.path.join(DEST, f'{cp}.jpg'), quality=86, optimize=True)
        # miniatura: faixa central (onde fica o CP), na proporção da miniatura
        w, h = im.size
        ch = round(w * MINI[1] / MINI[0] * 0.55)          # recorte mais baixo que a foto: destaca o CP
        y0 = max(0, (h - ch) // 2)
        mini = im.crop((0, y0, w, min(h, y0 + ch))).resize((MINI[0] * 2, round(MINI[0] * 2 * min(ch, h) / w)), Image.LANCZOS)
        mini.save(os.path.join(DEST, f'{cp}-mini.jpg'), quality=82, optimize=True)
        fotos[cp] = {'src': f'assets/tracao/fotos/{cp}.jpg?v={versao}', 'mini': f'assets/tracao/fotos/{cp}-mini.jpg?v={versao}',
                     'arquivo': os.path.relpath(p, PASTA)}
        print(f'{cp}: {os.path.relpath(p, PASTA)}')
    with open(SAIDA, 'w', encoding='utf-8') as f:
        f.write('// Fotos de rompimento dos CPs de tração. Gerado por Site/ferramentas/importar_tracao_fotos.py\n')
        f.write('window.FOTOS_TRACAO = ' + json.dumps(fotos, ensure_ascii=False, indent=1) + ';\n')
    print(f'\n{len(fotos)} fotos → {os.path.relpath(SAIDA, RAIZ)}')
    for a in avisos:
        print('AVISO:', a)


if __name__ == '__main__':
    main()
