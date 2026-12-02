/* Como Recebido · aba EBSD das páginas de seção (criadas por js/comorecebido.js)
 * Dados: dados/cr-ebsd.js (window.EBSD_CR), gerado por Site/ferramentas/importar_ebsd_cr.py
 * Gráficos: funções de js/kit1-ebsd.js (window.EBSD_UTIL)
 */
(function () {
  const D = window.EBSD_CR, U = window.EBSD_UTIL;
  if (!D || !U) return;
  const { grafico, legenda, GND_EIXO, sci, br, esc, FASES } = U;
  const SEC = { long: 'cr-long', circ: 'cr-circ' };
  const ORDEM = ['fases', 'bc', 'ipfz', 'kam'];
  const magTxt = (r) => `${Math.round(r.mag)}×`;
  const estado = {};          // por seção: { i: mapa escolhido, off: Set de séries ocultas }
  const ro = new ResizeObserver(() => Object.keys(estado).forEach(desenhar));

  function painel(sec) {
    return document.querySelector(`.slide[data-id="${SEC[sec]}"] .cr-panel[data-tab="ebsd"]`);
  }
  function gndSeries(r, off) {
    const g = r.gnd; if (!g) return [];
    return ['austenita', 'ferrita', 'total'].filter(f => g.fases[f]).map(f => ({ k: f, nome: FASES[f].nome, cor: FASES[f].cor, dash: FASES[f].dash, xs: g.log10_centro, ys: g.fases[f].hist, on: !off.has(f) }));
  }

  function preencher(sec) {
    const box = painel(sec); if (!box) return;
    const st = estado[sec] || (estado[sec] = { i: 0, off: new Set() });
    const lista = D[sec], r = lista[st.i];
    const figs = ORDEM.filter(k => r.figuras[k]), tex = Object.keys(r.textura || {});
    const fs = r.fases || {}, g = r.graos ? r.graos.fases : {}, ct = r.contornos;
    box.innerHTML = `
      <div class="eb-body cr-eb">
        <div class="eb-top">
          <div class="eb-mag" role="group" aria-label="Mapa">
            ${lista.map((m, i) => `<button type="button" class="chip ${st.i === i ? 'on' : ''}" data-cr-mapa="${i}" data-sec="${sec}">${magTxt(m)} · ${esc(m.papel)}</button>`).join('')}
          </div>
          <dl class="eb-info">
            <div><dt>Passo</dt><dd>${br(r.passo_um, 3)} µm</dd></div>
            <div><dt>Área</dt><dd>${br(r.area_um[0], 0)} × ${br(r.area_um[1], 0)} µm</dd></div>
            <div><dt>Cobertura</dt><dd>${br(r.cobertura, 0)} %</dd></div>
          </dl>
          <div class="eb-fases">${['ferrita', 'austenita', 'sigma'].filter(k => fs[k] != null).map(k =>
            `<span class="eb-f"><i style="background:${FASES[k].cor}"></i>${FASES[k].nome} <b>${br(fs[k], 1)} %</b></span>`).join('')}</div>
          ${ct ? `<div class="eb-fases eb-cont"><span class="eb-f">Contornos de grão:</span>${[['baixo', 'LAGB 2–5°'], ['medio', 'MAGB 5–15°'], ['alto', 'HAGB ≥ 15°']].map(([k, t]) =>
            `<span class="eb-f">${t} <b>${br(ct[k], 1)} %</b></span>`).join('')}</div>` : ''}
        </div>
        <div class="eb-main">
          <div class="eb-maps" style="--n:${figs.length}">${figs.map((k, i) => `
            <button type="button" class="eb-map" data-cr-fig="${i}" data-sec="${sec}" aria-label="Ampliar ${esc(r.figuras[k].nome)}">
              <img src="${esc(r.figuras[k].src)}" alt="${esc(r.figuras[k].nome)} · ${magTxt(r)}" loading="lazy">
              <span>${esc(r.figuras[k].nome)}</span>
            </button>`).join('')}</div>
          <div class="eb-side">
            <figure class="eb-chart">
              <figcaption>Distribuição de GND · ${magTxt(r)}</figcaption>
              ${legenda(gndSeries(r, st.off), `crgnd-${sec}`)}
              <div class="ch-chart eb-plot" data-plot="crgnd-${sec}"><svg></svg><div class="ch-tip" hidden></div></div>
              ${r.gnd ? `<p class="eb-nota">Mediana: ${['ferrita', 'austenita'].filter(f => r.gnd.fases[f]).map(f => `${FASES[f].nome} ${sci(r.gnd.fases[f].mediana)}`).join(' · ')} m⁻²</p>` : ''}
            </figure>
            <div class="eb-chart eb-ecd">
              <p class="eb-ecd-t">Tamanho de grão · diâmetro de círculo equivalente (ECD)</p>
              <table class="eb-ecd-tab">
                <thead><tr><th>Fase</th><th>Grãos</th><th title="ECD médio ponderado pela área">ECD médio (µm)</th><th>ECD máx. (µm)</th></tr></thead>
                <tbody>${['ferrita', 'austenita'].filter(f => g[f]).map(f => `<tr><td><i style="background:${FASES[f].cor}"></i>${FASES[f].nome}</td><td>${g[f].n}</td><td>${br(g[f].media_area, 1)}</td><td>${br(g[f].max, 0)}</td></tr>`).join('')}</tbody>
              </table>
              <p class="eb-nota">ECD médio ponderado pela área. HAGB só com contornos de grão (δ/δ, γ/γ); interfaces δ/γ não entram.</p>
            </div>
          </div>
        </div>
        ${tex.length ? `<figure class="eb-chart cr-tex">
          <figcaption>Textura · densidade da IPF na direção de laminação (RD = eixo do tubo)</figcaption>
          <div class="cr-tex-imgs">${tex.map((k, i) => `
            <button type="button" class="eb-map" data-cr-fig="${figs.length + i}" data-sec="${sec}" aria-label="Ampliar ${esc(r.textura[k].nome)}">
              <img src="${esc(r.textura[k].src)}" alt="${esc(r.textura[k].nome)}" loading="lazy">
              <span>${esc(r.textura[k].nome)}</span>
            </button>`).join('')}</div>
          <p class="eb-nota">Intensidade em múltiplos da distribuição aleatória (mrd), escala fixa 0–5. Valores próximos de 1 = orientação aleatória.</p>
        </figure>` : ''}
        <p class="eb-nota">${Math.abs(r.passo_um - 1.165) < 0.02
          ? `Mesmo passo (${br(r.passo_um, 3)} µm) dos mapas de baixa magnificação do Kit 1 e das duas seções: GND e tamanho de grão comparáveis com os de 2, 4 e 6 % σ.`
          : `${r.area_um[0] * r.area_um[1] > lista[0].area_um[0] * lista[0].area_um[1] ? `Área ~${Math.round(r.area_um[0] * r.area_um[1] / (lista[0].area_um[0] * lista[0].area_um[1]))}× maior que a do mapa de ${magTxt(lista[0])}: visão geral do bandeamento.` : `Campo menor que o do mapa de ${magTxt(lista[0])}: detalhe dos grãos.`} Passo diferente (${br(r.passo_um, 2)} µm), então o GND não é comparável com o dos mapas de 453×.`}
          Frações sobre os pontos indexados (${br(r.indexado, 0)} %). Mapa ${esc(r.ctf)}.</p>
      </div>`;
    box.querySelectorAll('.eb-plot').forEach(p => ro.observe(p));
    desenhar(sec);
  }

  function desenhar(sec) {
    const box = painel(sec), st = estado[sec]; if (!box || !st) return;
    const p = box.querySelector(`[data-plot="crgnd-${sec}"]`);
    if (p) grafico(p, { series: gndSeries(D[sec][st.i], st.off), ...GND_EIXO });
  }

  document.addEventListener('click', (e) => {
    const m = e.target.closest('[data-cr-mapa]');
    if (m) { estado[m.dataset.sec].i = +m.dataset.crMapa; preencher(m.dataset.sec); return; }
    const l = e.target.closest('[data-leg^="crgnd-"]');
    if (l) {
      const sec = l.dataset.leg.split('-')[1], off = estado[sec].off;
      off.has(l.dataset.k) ? off.delete(l.dataset.k) : off.add(l.dataset.k);
      l.classList.toggle('on');
      desenhar(sec);
      e.stopPropagation();
      return;
    }
    const f = e.target.closest('[data-cr-fig]');
    if (f) { e.stopPropagation(); abrir(f.dataset.sec, +f.dataset.crFig); }
  }, true);

  /* ampliar mapas (← → percorrem as figuras do mapa aberto) */
  const lb = document.createElement('div');
  lb.className = 'lb eb-lb';
  lb.innerHTML = '<div class="lb-one"></div><p class="lb-cap"></p><button class="lb-close" type="button" aria-label="Fechar">✕</button>';
  document.body.appendChild(lb);
  let atual = null;
  function abrir(sec, i) {
    const r = D[sec][estado[sec].i], todas = { ...r.figuras, ...(r.textura || {}) };
    const figs = ORDEM.filter(k => r.figuras[k]).concat(Object.keys(r.textura || {}));
    i = (i + figs.length) % figs.length; atual = { sec, i };
    const fg = todas[figs[i]];
    lb.querySelector('.lb-one').innerHTML = `<img src="${esc(fg.src)}" alt="${esc(fg.nome)}">${fg.legenda ? `<img class="cr-eb-leg" src="${esc(fg.legenda)}" alt="Legenda IPF-Z">` : ''}`;
    lb.querySelector('.lb-cap').innerHTML = `<b>EBSD · Como Recebido · ${sec === 'long' ? 'longitudinal' : 'circunferencial'} · ${magTxt(r)}</b> · ${esc(fg.nome)} · ${i + 1} / ${figs.length} <span class="lb-hint">← → para navegar · Esc para fechar</span>`;
    lb.classList.add('open');
  }
  const fechar = () => { lb.classList.remove('open'); atual = null; };
  lb.addEventListener('click', (e) => { if (!e.target.closest('img')) fechar(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open') || !atual) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.stopPropagation(); e.preventDefault(); abrir(atual.sec, atual.i + (e.key === 'ArrowRight' ? 1 : -1)); }
  }, true);

  Object.keys(D).forEach(preencher);
})();
