"""Importa os resultados de EBSD do Kit 1 para o site.

Lê  KIT 1/EBSD/<c>pct/   (c = 2, 4, 6)
      <c>pct NN.ctf  ou  <c>pct_NN.ctf            mapa bruto (só o cabeçalho é lido)
      <c>pct NN_resultados/<c>pct_NN_-_*.png/.csv  figuras e dados exportados (MTEX)
Grava Site/assets/kit1/ebsd/*.jpg e Site/dados/kit1-ebsd.js (window.EBSD_KIT1)

Mapas usados (mesma magnificação nas três condições, para comparar):
    baixa = 453×   ·   alta = 4530×      (ver MAPAS abaixo; troque o número para usar outro mapa)

Calculado a partir dos .csv (não das figuras):
  - frações de fase: contagem de pixels de <...>_Fases.csv (sobre os pontos indexados);
  - contornos: comprimento por classe (baixo 2–5°, médio 5–15°, alto ≥ 15°) de Contornos_por_angulo.csv,
    só contornos de grão (mesma fase); com interfaces δ/γ etc. em contornos_com_interfaces;
  - tamanho de grão: Grain_ECD_Map.csv (um registro por grão) → histograma ponderado pela área, por fase;
  - KAM: Distribuicao_KAM.csv (fração de pontos por classe de KAM, por fase);
  - GND: <mapa>_-_GND.csv (densidade por pixel, m⁻²) → distribuição em log10 (classes de 0,1 década)
    por fase e total, com média, mediana, P5 e P95. Se o mapa não tem GND, usa GND_MAPA_ALT
    (outro mapa com o mesmo passo).

Uso (na pasta "Dados obtidos"):
    python3 Site/ferramentas/importar_ebsd.py
"""
import collections
import csv
import glob
import json
import math
import os
import re
import time
import io
import zipfile

from PIL import Image

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ORIGEM = os.path.join(RAIZ, 'KIT 1', 'EBSD')
DEST = os.path.join(RAIZ, 'Site', 'assets', 'kit1', 'ebsd')
SAIDA = os.path.join(RAIZ, 'Site', 'dados', 'kit1-ebsd.js')
LARGURA = 1400

MAPAS = {2: {'baixa': '01', 'alta': '04'},
         4: {'baixa': '02', 'alta': '03'},     # 03 = 4531× (cobertura 97 %); o 04 também é 4531×, mas com 67 %
         6: {'baixa': '02', 'alta': '04'}}
FIGURAS = {'bc': 'Band_Contrast', 'fases': 'Fases', 'contornos': 'Contornos_por_angulo', 'kam': 'KAM'}
SO_ALTA = {'contornos'}
# mapas sem pasta "Selecionadas Site": figuras escolhidas (mesmo conjunto dos outros mapas de alta)
FIGURAS_MAPA = {(4, '03'): [('bc', 'Band_Contrast_com_contorno', 'Banda de contraste com contornos'),
                            ('fases', 'Fases_legenda_interna', 'Mapa de fases'), ('kam', 'KAM', 'KAM')]}
# Pasta "Selecionadas Site" (ou "Selecionada Site") dentro de <mapa>_resultados: se existir, as figuras
# exibidas são exatamente as que estiverem nela, nesta ordem de tipo:
TIPOS_SEL = [('bc', r'Band_Contrast', 'Banda de contraste'), ('fases', r'Fases', 'Mapa de fases'),
             ('contornos', r'Contornos', 'Contornos de grão'), ('ipfz', r'IPF-Z', 'IPF-Z'),
             ('ipfx', r'IPF-X', 'IPF-X'), ('ipfy', r'IPF-Y', 'IPF-Y'), ('kam', r'KAM', 'KAM')]
FASE = {'Iron bcc (old)': 'ferrita', 'Iron bcc': 'ferrita', 'Iron fcc': 'austenita',
        'Sigma Phase': 'sigma', 'Chi-phase': 'chi'}
BIN_ECD = 5.0          # µm
GND_LOG = (11.0, 16.0, 0.1)   # log10(ρ GND / m⁻²): início, fim, largura da classe
# mapa sem GND exportado → mapa da mesma condição com o mesmo passo, usado só para o GND
GND_MAPA_ALT = {(2, '01'): '02'}


def achar(pasta, c, n, sufixo):
    """Arquivo de resultado: aceita '2pct 01_resultados/2pct_01_-_X' e '6pct_01_resultados/6pct_01_-_X'."""
    for d in (f'{c}pct {n}_resultados', f'{c}pct_{n}_resultados'):
        p = os.path.join(pasta, d, f'{c}pct_{n}_-_{sufixo}')
        if os.path.exists(p):
            return p
    return None


def pasta_selecionadas(pasta, c, n):
    for d in (f'{c}pct {n}_resultados', f'{c}pct_{n}_resultados'):
        for sel in ('Selecionadas Site', 'Selecionada Site', 'Selecionadas site', 'Selecionada site'):
            p = os.path.join(pasta, d, sel)
            if os.path.isdir(p):
                return p
    return None


def cabecalho_ctf(pasta, c, n):
    for nome in (f'{c}pct {n}.ctf', f'{c}pct_{n}.ctf'):
        p = os.path.join(pasta, nome)
        if os.path.exists(p):
            with open(p, 'rb') as f:
                txt = f.read(4000).decode('latin-1')
            campos = txt.replace('\r', '').split('\n')
            info = {'arquivo': nome}
            for ln in campos:
                partes = ln.split('\t')
                for i, k in enumerate(partes[:-1]):
                    if k in ('XCells', 'YCells', 'XStep', 'YStep', 'Mag', 'Coverage', 'KV'):
                        try:
                            info[k] = float(partes[i + 1])
                        except ValueError:
                            pass
            return info
    return {}


def ler_csv(p):
    with open(p, newline='', encoding='utf-8-sig') as f:
        return list(csv.DictReader(f))


def fracoes_fase(p):
    cont = collections.Counter()
    with open(p, newline='', encoding='utf-8-sig') as f:
        for r in csv.DictReader(f):
            cont[r['fase']] += 1
    total = sum(cont.values())
    idx = {FASE.get(k, k): v for k, v in cont.items() if k in FASE}
    n_idx = sum(idx.values())
    return {k: round(v / n_idx * 100, 2) for k, v in idx.items()}, round(n_idx / total * 100, 1) if total else None


def contornos(p, interfaces=False):
    """Fração (% do comprimento) por classe de desorientação: baixo 2–5°, medio 5–15°, alto ≥ 15°.
    Por padrão só contornos de grão (mesma fase: δ/δ, γ/γ, σ/σ); interfaces=True inclui δ/γ, γ/σ etc."""
    comp = collections.defaultdict(float)
    for r in ler_csv(p):
        if not interfaces and '/' in r['fase']:
            continue
        comp[r['classe']] += float(r['comprimento_um'])
    tot = sum(comp.values())
    return {k: round(comp.get(k, 0) / tot * 100, 1) for k in ('baixo', 'medio', 'alto')} if tot else {}


def graos(p):
    por = collections.defaultdict(list)
    for r in ler_csv(p):
        f = FASE.get(r['fase'])
        if f:
            por[f].append((float(r['ECD_um']), float(r['area_um2'])))
    out = {}
    vmax = max((e for v in por.values() for e, _ in v), default=0)
    nb = max(1, math.ceil(vmax / BIN_ECD))
    for f, v in por.items():
        area = sum(a for _, a in v)
        hist = [0.0] * nb
        for e, a in v:
            hist[min(nb - 1, int(e // BIN_ECD))] += a / area
        out[f] = {'n': len(v),
                  'media': round(sum(e for e, _ in v) / len(v), 2),
                  'media_area': round(sum(e * a for e, a in v) / area, 2),
                  'max': round(max(e for e, _ in v), 2),
                  'hist': [round(h, 5) for h in hist]}
    return {'bin_um': BIN_ECD, 'fases': out}


def kam(p):
    rows = ler_csv(p)
    cols = [k for k in rows[0] if k.startswith('fracao_')]
    return {'centro': [float(r['KAM_centro_graus']) for r in rows],
            **{c.replace('fracao_', ''): [round(float(r[c]), 5) for r in rows] for c in cols}}


def gnd(p):
    """Distribuição de log10(GND) por fase a partir do .csv por pixel (x_um, y_um, fase, GND_m2)."""
    a, b, w = GND_LOG
    nb = int(round((b - a) / w))
    por = collections.defaultdict(list)
    with open(p, newline='', encoding='utf-8-sig') as f:
        for r in csv.DictReader(f):
            fz = FASE.get(r['fase'])
            if not fz:
                continue
            try:
                v = float(r['GND_m2'])
            except ValueError:
                continue
            if v > 0 and math.isfinite(v):
                por[fz].append(v)
    por['total'] = [v for k in list(por) for v in por[k]]
    out = {}
    for fz, v in por.items():
        if not v:
            continue
        v.sort()
        n = len(v)
        hist = [0] * nb
        for x in v:
            hist[min(nb - 1, max(0, int((math.log10(x) - a) // w)))] += 1
        q = lambda t: v[min(n - 1, int(t * (n - 1)))]
        out[fz] = {'n': n, 'media': sum(v) / n, 'mediana': q(.5), 'p5': q(.05), 'p95': q(.95),
                   'hist': [round(h / n, 5) for h in hist]}
    return {'log10_centro': [round(a + w * (i + .5), 3) for i in range(nb)], 'fases': out}


def abrir_img(origem):
    """Abre PNG/JPG; para .photo-edit (documento do Photomator) usa a prévia embutida
    (QuickLook/Thumbnail.webp, ~1024 px), que já mostra a imagem com a edição."""
    if origem.lower().endswith('.photo-edit'):
        with zipfile.ZipFile(origem) as z:
            return Image.open(io.BytesIO(z.read('QuickLook/Thumbnail.webp')))
    return Image.open(origem)


def salvar_img(origem, destino):
    im = abrir_img(origem).convert('RGB')
    if im.width > LARGURA:
        im = im.resize((LARGURA, round(im.height * LARGURA / im.width)), Image.LANCZOS)
    im.save(destino, quality=88, optimize=True)
    return im.size


def adicionar_gnd(reg, pasta, c, n, avisos):
    n_gnd = n
    p = achar(pasta, c, n, 'GND.csv')
    if not p and (c, n) in GND_MAPA_ALT:
        n_gnd = GND_MAPA_ALT[(c, n)]
        p = achar(pasta, c, n_gnd, 'GND.csv')
        if p:
            avisos.append(f'{c}% mapa {n}: sem GND.csv; GND do mapa {n_gnd} (mesmo passo).')
    if not p:
        avisos.append(f'{c}% mapa {n}: sem GND.csv.')
        return
    reg['gnd'] = gnd(p)
    reg['gnd']['mapa'] = n_gnd
    reg['gnd']['passo_um'] = cabecalho_ctf(pasta, c, n_gnd).get('XStep')


def main():
    versao = int(time.time())
    os.makedirs(DEST, exist_ok=True)
    for f in glob.glob(os.path.join(DEST, '*.jpg')):
        os.remove(f)
    dados, avisos = {}, []
    for c, mapas in MAPAS.items():
        pasta = os.path.join(ORIGEM, f'{c}pct')
        dados[str(c)] = {}
        for mag, n in mapas.items():
            info = cabecalho_ctf(pasta, c, n)
            reg = {'mapa': n, 'ctf': info.get('arquivo'), 'mag': info.get('Mag'), 'passo_um': info.get('XStep'),
                   'cobertura': info.get('Coverage'),
                   'area_um': [round(info['XCells'] * info['XStep'], 1), round(info['YCells'] * info['YStep'], 1)] if 'XCells' in info else None,
                   'figuras': {}}
            sel = pasta_selecionadas(pasta, c, n)
            if sel:
                pngs = sorted(glob.glob(os.path.join(sel, '*.png')) + glob.glob(os.path.join(sel, '*.jpg')))
                edits = sorted(glob.glob(os.path.join(sel, '*.photo-edit')))
                for k, padrao, rotulo in TIPOS_SEL:
                    casa = lambda f: re.search(r'_-_' + padrao, os.path.basename(f))
                    p = next((f for f in pngs if casa(f)), None) or next((f for f in edits if casa(f)), None)
                    if p and p.endswith('.photo-edit'):
                        avisos.append(f'{c}% {mag}: {os.path.basename(p)} é um documento do Photomator; '
                                      'usada a prévia embutida (~1024 px). Exporte em PNG para resolução total.')
                    if not p:
                        continue
                    nome = f'{c}pct-{mag}-{k}.jpg'
                    w, h = salvar_img(p, os.path.join(DEST, nome))
                    if 'com_contorno' in p:
                        rotulo += ' com contornos'
                    reg['figuras'][k] = {'src': f'assets/kit1/ebsd/{nome}?v={versao}', 'w': w, 'h': h,
                                         'nome': rotulo, 'arquivo': os.path.basename(p)}
                reg['selecionadas'] = os.path.relpath(sel, ORIGEM)
            elif (c, n) in FIGURAS_MAPA:
                for k, suf, rotulo in FIGURAS_MAPA[(c, n)]:
                    p = achar(pasta, c, n, suf + '.png')
                    if not p:
                        avisos.append(f'{c}% {mag} (mapa {n}): falta {suf}.png')
                        continue
                    nome = f'{c}pct-{mag}-{k}.jpg'
                    w, h = salvar_img(p, os.path.join(DEST, nome))
                    reg['figuras'][k] = {'src': f'assets/kit1/ebsd/{nome}?v={versao}', 'w': w, 'h': h,
                                         'nome': rotulo, 'arquivo': os.path.basename(p)}
            else:
                avisos.append(f'{c}% {mag} (mapa {n}): sem pasta "Selecionadas Site"; usando as figuras padrão.')
                for k, suf in FIGURAS.items():
                    if k in SO_ALTA and mag != 'alta':
                        continue
                    p = achar(pasta, c, n, suf + '.png')
                    if not p:
                        avisos.append(f'{c}% {mag} (mapa {n}): falta {suf}.png')
                        continue
                    nome = f'{c}pct-{mag}-{k}.jpg'
                    w, h = salvar_img(p, os.path.join(DEST, nome))
                    reg['figuras'][k] = {'src': f'assets/kit1/ebsd/{nome}?v={versao}', 'w': w, 'h': h}
            p = achar(pasta, c, n, 'Fases.csv')
            if p:
                reg['fases'], reg['indexado'] = fracoes_fase(p)
            p = achar(pasta, c, n, 'Contornos_por_angulo.csv')
            if p:
                reg['contornos'] = contornos(p)
                reg['contornos_com_interfaces'] = contornos(p, interfaces=True)
            p = achar(pasta, c, n, 'Grain_ECD_Map.csv')
            if p:
                reg['graos'] = graos(p)
            p = achar(pasta, c, n, 'Distribuicao_KAM.csv')
            if p:
                reg['kam'] = kam(p)
            adicionar_gnd(reg, pasta, c, n, avisos)
            dados[str(c)][mag] = reg
            fs = reg.get('fases', {})
            print(f"   figuras: {', '.join(reg['figuras'])}")
            print(f"{c}% {mag:5s} mapa {n}: {reg['mag']:.0f}×  passo {reg['passo_um']} µm  "
                  f"δ {fs.get('ferrita')} γ {fs.get('austenita')} σ {fs.get('sigma')} χ {fs.get('chi')}  "
                  f"grãos {sum(v['n'] for v in reg.get('graos', {}).get('fases', {}).values())}")
    with open(SAIDA, 'w', encoding='utf-8') as f:
        f.write('// EBSD do Kit 1 (453× e 4530×). Gerado por Site/ferramentas/importar_ebsd.py\n')
        f.write('window.EBSD_KIT1 = ' + json.dumps(dados, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('Gravado:', os.path.relpath(SAIDA, RAIZ))
    for a in avisos:
        print('AVISO:', a)


if __name__ == '__main__':
    main()
