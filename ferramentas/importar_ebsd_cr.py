"""Importa o EBSD do material Como Recebido (seções longitudinal e circunferencial) para o site.

Lê  Antes e Depois do Tratamento termico/Antes/<Longitudinal|Circunferencial>/EBSD/
      <mapa>.ctf                      cabeçalho (magnificação, passo, cobertura)
      <mapa>_resultados/<...>_-_*.png/.csv  figuras e dados exportados (MTEX)
Grava Site/assets/como-recebido/ebsd/*.jpg e Site/dados/cr-ebsd.js (window.EBSD_CR)

Mapas usados (MAPAS): o de 453× (mesmo passo dos mapas de baixa magnificação do Kit 1, para
comparar) e o de 227× (área ~4× maior, visão geral do bandeamento). O "x500"/"x250" do nome
do arquivo não é a magnificação real; vale a do .ctf.

Os cálculos (frações, grãos, contornos, GND) usam as mesmas funções de importar_ebsd.py.

Uso (na pasta "Dados obtidos"):
    python3 Site/ferramentas/importar_ebsd_cr.py
"""
import glob
import json
import os
import time

import importar_ebsd as eb

RAIZ = eb.RAIZ
ORIGEM = os.path.join(RAIZ, 'Antes e Depois do Tratamento termico', 'Antes')
DEST = os.path.join(RAIZ, 'Site', 'assets', 'como-recebido', 'ebsd')
SAIDA = os.path.join(RAIZ, 'Site', 'dados', 'cr-ebsd.js')

MAPAS = {'long': [('Longitudinal Como Recebido x500 Map Data 1', 'principal'),
                  ('Longitudinal Como Recebido x250 Map Data 2', 'visão geral')],
         # circunferencial: o de 3625× (Map Data 1) ficou de fora: só 28 grãos, δ 25 % (não representativo)
         'circ': [('MB MB MEIO_x250_V1 Map Data 2', 'principal'),
                  ('MB MB MEIO_x500 Map Data 3', 'detalhe')]}
SECAO_PASTA = {'long': 'Longitudinal', 'circ': 'Circunferencial'}
# figuras exibidas, nesta ordem: (chave, sufixo do arquivo, rótulo)
FIGURAS = [('fases', 'Fases_legenda_interna', 'Mapa de fases'),
           ('bc', 'Band_Contrast_com_contorno', 'Banda de contraste com contornos'),
           ('ipfz', 'IPF-Z', 'IPF-Z')]
# figuras extras por seção (entram depois das de FIGURAS)
FIGURAS_SECAO = {'long': [('kam', 'KAM', 'KAM')], 'circ': [('kam', 'KAM', 'KAM')]}
# textura: figuras extras por mapa (densidade da IPF na direção de laminação, por fase)
TEXTURA = {'Longitudinal Como Recebido x250 Map Data 2': [
    ('ipfx_gama', 'Densidade_IPF-X_-_Austenita', 'Densidade IPF-X (RD) · austenita (γ)'),
    ('ipfx_delta', 'Densidade_IPF-X_-_Ferrita', 'Densidade IPF-X (RD) · ferrita (δ)')]}


def cabecalho(ctf):
    with open(ctf, 'rb') as f:
        txt = f.read(4000).decode('latin-1').replace('\r', '')
    info = {}
    for ln in txt.split('\n'):
        p = ln.split('\t')
        for i, k in enumerate(p[:-1]):
            if k in ('XCells', 'YCells', 'XStep', 'YStep', 'Mag', 'Coverage'):
                try:
                    info[k] = float(p[i + 1])
                except ValueError:
                    pass
    return info


def main():
    versao = int(time.time())
    os.makedirs(DEST, exist_ok=True)
    for f in glob.glob(os.path.join(DEST, '*.jpg')):
        os.remove(f)
    dados, avisos = {}, []
    for sec, mapas in MAPAS.items():
        base = os.path.join(ORIGEM, SECAO_PASTA[sec], 'EBSD')
        lista = []
        for j, (nome, papel) in enumerate(mapas, 1):
            res = os.path.join(base, nome + '_resultados')
            achar = lambda suf: next(iter(glob.glob(os.path.join(res, f'*_-_{suf}'))), None)
            info = cabecalho(os.path.join(base, nome + '.ctf'))
            reg = {'id': f'm{j}', 'papel': papel, 'mapa': nome, 'ctf': nome + '.ctf', 'mag': info.get('Mag'),
                   'passo_um': info.get('XStep'), 'cobertura': info.get('Coverage'),
                   'area_um': [round(info['XCells'] * info['XStep'], 1), round(info['YCells'] * info['YStep'], 1)],
                   'figuras': {}}
            for k, suf, rotulo in FIGURAS + FIGURAS_SECAO.get(sec, []):
                p = achar(suf + '.png')
                if not p:
                    avisos.append(f'{nome}: falta {suf}.png')
                    continue
                arq = f'{sec}-{reg["id"]}-{k}.jpg'
                w, h = eb.salvar_img(p, os.path.join(DEST, arq))
                reg['figuras'][k] = {'src': f'assets/como-recebido/ebsd/{arq}?v={versao}', 'w': w, 'h': h,
                                     'nome': rotulo, 'arquivo': os.path.basename(p)}
            for k, suf, rotulo in TEXTURA.get(nome, []):
                p = achar(suf + '.png')
                if not p:
                    avisos.append(f'{nome}: falta {suf}.png')
                    continue
                arq = f'{sec}-{reg["id"]}-{k}.jpg'
                w, h = eb.salvar_img(p, os.path.join(DEST, arq))
                reg.setdefault('textura', {})[k] = {'src': f'assets/como-recebido/ebsd/{arq}?v={versao}', 'w': w, 'h': h,
                                                    'nome': rotulo, 'arquivo': os.path.basename(p)}
            p = achar('Legenda_IPF-Z_fases_cubicas.png')
            if p and 'ipfz' in reg['figuras']:
                arq = f'{sec}-{reg["id"]}-ipfz-legenda.jpg'
                eb.salvar_img(p, os.path.join(DEST, arq))
                reg['figuras']['ipfz']['legenda'] = f'assets/como-recebido/ebsd/{arq}?v={versao}'
            if (p := achar('Fases.csv')):
                reg['fases'], reg['indexado'] = eb.fracoes_fase(p)
            if (p := achar('Grain_ECD_Map.csv')):
                reg['graos'] = eb.graos(p)
            if (p := achar('Contornos_por_angulo.csv')):
                reg['contornos'] = eb.contornos(p)
                reg['contornos_com_interfaces'] = eb.contornos(p, interfaces=True)
            if (p := achar('GND.csv')):
                reg['gnd'] = eb.gnd(p)
                reg['gnd']['passo_um'] = reg['passo_um']
            lista.append(reg)
            fs = reg.get('fases', {})
            print(f"{sec} {reg['id']} {nome}: {reg['mag']:.0f}× passo {reg['passo_um']} µm  "
                  f"δ {fs.get('ferrita')} γ {fs.get('austenita')}  HAGB {reg.get('contornos', {}).get('alto')} %  "
                  f"figuras: {', '.join(reg['figuras'])}")
        dados[sec] = lista
    with open(SAIDA, 'w', encoding='utf-8') as f:
        f.write('// EBSD do material Como Recebido. Gerado por Site/ferramentas/importar_ebsd_cr.py\n')
        f.write('window.EBSD_CR = ' + json.dumps(dados, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('Gravado:', os.path.relpath(SAIDA, RAIZ))
    for a in avisos:
        print('AVISO:', a)


if __name__ == '__main__':
    main()
