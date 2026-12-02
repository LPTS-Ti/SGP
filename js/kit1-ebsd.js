/* Kit 1 · EBSD: preenche as páginas "EBSD" de cada condição (criadas por js/kit1.js)
 * e cria a página de comparação 2 / 4 / 6 %.
 * Dados: dados/kit1-ebsd.js (window.EBSD_KIT1), gerado por Site/ferramentas/importar_ebsd.py
 */
(function () {
  const D = window.EBSD_KIT1;
  if (!D) return;
  const NS = 'http://www.w3.org/2000/svg';
  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const br = (v, d = 1) => (v == null || isNaN(v)) ? '—' : Number(v).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });

  /* cores das fases na convenção dos mapas (δ azul, γ vermelho, σ amarelo), escurecidas para o fundo branco */
  const FASES = {
    ferrita:   { nome: 'δ',   cor: '#2a5bd7' },
    austenita: { nome: 'γ', cor: '#d0342c' },
    sigma:     { nome: 'σ',     cor: '#b07d00' },
    chi:       { nome: 'χ',       cor: '#7a4fb3' },
    total:     { nome: 'Total',         cor: '#5f6b76', dash: '5 4' },
  };
  const COND = { 2: { nome: '2% σ', cor: '#2a6fc9' }, 4: { nome: '4% σ', cor: '#c94f1e' }, 6: { nome: '6% σ', cor: '#13835c' } };
  const MAG = { baixa: 'Baixa magnificação', alta: 'Alta magnificação' };
  // ordem de exibição: o mapa de fases vem primeiro (fica em destaque quando há 3 mapas)
  const FIG = { fases: 'Mapa de fases', bc: 'Banda de contraste', contornos: 'Contornos de grão', ipfz: 'IPF-Z', ipfx: 'IPF-X', ipfy: 'IPF-Y', kam: 'KAM' };
  const figNome = (r, k) => (r.figuras[k] && r.figuras[k].nome) || FIG[k];
  const conds = Object.keys(D).sort((a, b) => a - b);
  const magTxt = (r) => r && r.mag ? `${r.mag >= 4000 ? Math.round(r.mag / 10) * 10 : Math.round(r.mag)}×` : '';   // 4531 → 4530×
  const kamMedio = (k, f) => {
    if (!k || !k[f]) return null;
    const s = k[f].reduce((a, b) => a + b, 0);
    return s ? k.centro.reduce((a, x, i) => a + x * k[f][i], 0) / s : null;
  };

  /* ---------- gráfico de linhas simples (SVG), fundo branco ---------- */
  function grafico(box, { series, xlabel, ylabel, xmin = 0, xmax, passoX, passoY, degrau, fmtY = (v) => br(v, 2), fmtX = null, fmtXtip = null }) {
    const svg = box.querySelector('svg'), tip = box.querySelector('.ch-tip');
    const W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = '';
    const M = { l: 64, r: 16, t: 14, b: 48 }, iw = W - M.l - M.r, ih = H - M.t - M.b;
    const vis = series.filter(s => s.on !== false);
    let ymax = Math.max(0.01, ...vis.flatMap(s => s.ys));
    const py = passoY || (ymax > .5 ? .1 : ymax > .2 ? .05 : ymax > .1 ? .02 : .01);
    ymax = Math.ceil(ymax * 1.08 / py) * py;
    const x = (v) => M.l + (v - xmin) / (xmax - xmin) * iw, y = (v) => M.t + ih - v / ymax * ih;
    const el = (tag, a, p = svg) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
    const g0 = el('g', { class: 'ax' });
    for (let v = 0; v <= ymax + 1e-9; v += py) {
      el('line', { x1: M.l, x2: M.l + iw, y1: y(v), y2: y(v), class: v === 0 ? 'base' : 'grid' }, g0);
      el('text', { x: M.l - 8, y: y(v) + 4, 'text-anchor': 'end' }, g0).textContent = br(v, py < .1 ? 2 : 1);
    }
    for (let v = xmin; v <= xmax + 1e-9; v += passoX) {
      el('line', { x1: x(v), x2: x(v), y1: M.t + ih, y2: M.t + ih + 5, class: 'base' }, g0);
      el('text', { x: x(v), y: M.t + ih + 21, 'text-anchor': 'middle' }, g0).textContent = fmtX ? fmtX(v) : br(v, passoX < 1 ? 1 : 0);
    }
    el('text', { x: M.l + iw / 2, y: H - 6, 'text-anchor': 'middle', class: 'ttl' }, g0).textContent = xlabel;
    el('text', { x: 16, y: M.t + ih / 2, 'text-anchor': 'middle', class: 'ttl', transform: `rotate(-90 16 ${M.t + ih / 2})` }, g0).textContent = ylabel;
    const pts = [];
    vis.forEach(s => {
      let d = '';
      s.xs.forEach((xv, i) => {
        if (xv > xmax || xv < xmin) return;
        if (degrau) {
          const x0 = x(xv - degrau / 2), x1 = x(Math.min(xmax, xv + degrau / 2)), yy = y(s.ys[i]);
          d += (d ? 'L' : 'M') + x0.toFixed(1) + ',' + yy.toFixed(1) + 'L' + x1.toFixed(1) + ',' + yy.toFixed(1);
        } else d += (d ? 'L' : 'M') + x(xv).toFixed(1) + ',' + y(s.ys[i]).toFixed(1);
        pts.push({ X: x(xv), Y: y(s.ys[i]), s, i });
      });
      el('path', { d, fill: 'none', stroke: s.cor, 'stroke-width': 2.2, 'stroke-dasharray': s.dash || '', 'stroke-linejoin': 'round' });
      if (!degrau) s.xs.forEach((xv, i) => { if (xv <= xmax && xv >= xmin) el('circle', { cx: x(xv), cy: y(s.ys[i]), r: 2.6, fill: s.cor }); });
    });
    box.onpointermove = (e) => {
      const r = box.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      let best = null, bd = 20 * 20;
      pts.forEach(p => { const dd = (p.X - mx) ** 2 + (p.Y - my) ** 2; if (dd < bd) { bd = dd; best = p; } });
      if (!best) { tip.hidden = true; return; }
      const xs = best.s.xs[best.i];
      tip.innerHTML = `<b>${esc(best.s.nome)}</b><br>${esc(xlabel.split(' (')[0])} ${fmtXtip ? fmtXtip(xs) : degrau ? `${br(xs - degrau / 2, 1)}–${br(xs + degrau / 2, 1)}` : br(xs, 3)} · <span class="tv">${fmtY(best.s.ys[best.i])}</span>`;
      tip.hidden = false;
      tip.style.left = Math.min(Math.max(best.X, 90), r.width - 90) + 'px';
      tip.style.top = best.Y + 'px';
    };
    box.onpointerleave = () => { tip.hidden = true; };
  }

  const legenda = (series, grupo) => `<div class="eb-leg">${series.map(s => `
    <button type="button" class="chip ${s.on !== false ? 'on' : ''}" data-leg="${grupo}" data-k="${s.k}">
      <svg class="ls" viewBox="0 0 26 10" aria-hidden="true"><line x1="1" y1="5" x2="25" y2="5" stroke="${s.cor}" stroke-width="2.4" stroke-dasharray="${s.dash || ''}"/></svg>${esc(s.nome)}</button>`).join('')}</div>`;

  /* ---------- página EBSD de cada condição ---------- */
  // redesenha cada gráfico quando ele ganha tamanho (o slide aparece) ou muda de tamanho
  const ro = new ResizeObserver(() => { conds.forEach(desenhar); desenharComp(); });
  const estado = {};       // por condição: { mag, kamOff:Set, ecdOff:Set }
  function preencher(c) {
    const sec = document.querySelector(`.slide[data-id="kit1-${c}-ebsd"]`);
    if (!sec) return;
    const st = estado[c] || (estado[c] = { mag: 'baixa', kamOff: new Set(), gndOff: new Set(), ecdOff: new Set(['sigma']) });
    const r = D[c][st.mag], rb = D[c].baixa;
    const vazio = sec.querySelector('.ebsd-vazio');
    let corpo = sec.querySelector('.eb-body');
    if (!corpo) {
      corpo = document.createElement('div'); corpo.className = 'eb-body';
      if (vazio) vazio.replaceWith(corpo); else sec.appendChild(corpo);
      // link para a comparação na barra de condições
      const nav = sec.querySelector('.cond-acts .cond-tabs:last-child');
      if (nav && !nav.querySelector('[data-goto="kit1-ebsd-comp"]')) nav.insertAdjacentHTML('beforeend', '<a href="#kit1-ebsd-comp" data-goto="kit1-ebsd-comp">2 · 4 · 6%</a>');
    }
    const fases = r.fases || {};
    const figs = Object.keys(FIG).filter(k => r.figuras[k]);
    corpo.innerHTML = `
      <div class="eb-top">
        <div class="eb-mag" role="group" aria-label="Magnificação">
          ${['baixa', 'alta'].map(m => `<button type="button" class="chip ${st.mag === m ? 'on' : ''}" data-mag="${m}" data-c="${c}">${magTxt(D[c][m])} · ${m}</button>`).join('')}
        </div>
        <dl class="eb-info">
          <div><dt>Mapa</dt><dd>${esc(r.ctf || r.mapa)}</dd></div>
          <div><dt>Passo</dt><dd>${br(r.passo_um, 3)} µm</dd></div>
          <div><dt>Área</dt><dd>${r.area_um ? `${br(r.area_um[0], 0)} × ${br(r.area_um[1], 0)} µm` : '—'}</dd></div>
          <div><dt>Cobertura</dt><dd>${br(r.cobertura, 0)} %</dd></div>
        </dl>
        <div class="eb-fases">${Object.keys(FASES).filter(k => fases[k] != null).map(k =>
          `<span class="eb-f"><i style="background:${FASES[k].cor}"></i>${FASES[k].nome} <b>${br(fases[k], k === 'sigma' || k === 'chi' ? 2 : 1)} %</b></span>`).join('')}</div>
        ${r.contornos ? `<div class="eb-fases eb-cont"><span class="eb-f">Contornos de grão:</span>${[['baixo', 'LAGB 2–5°'], ['medio', 'MAGB 5–15°'], ['alto', 'HAGB ≥ 15°']].map(([k, t]) =>
          `<span class="eb-f">${t} <b>${br(r.contornos[k], 1)} %</b></span>`).join('')}</div>` : ''}
      </div>
      <div class="eb-main">
      <div class="eb-maps" style="--n:${figs.length}">${figs.map((k, i) => `
        <button type="button" class="eb-map" data-c="${c}" data-i="${i}" aria-label="Ampliar ${esc(figNome(r, k))}">
          <img src="${esc(r.figuras[k].src)}" alt="${esc(figNome(r, k))} · ${esc(c)}% · ${magTxt(r)}" loading="lazy">
          <span>${esc(figNome(r, k))}</span>
        </button>`).join('')}</div>
      <div class="eb-side">
        <figure class="eb-chart">
          <figcaption>Distribuição de GND · ${magTxt(r)}${r.gnd && r.gnd.mapa !== r.mapa ? ` (mapa ${esc(r.gnd.mapa)}, mesmo passo)` : ''}</figcaption>
          ${legenda(gndSeries(r, st.gndOff), `gnd-${c}`)}
          <div class="ch-chart eb-plot" data-plot="gnd-${c}"><svg></svg><div class="ch-tip" hidden></div></div>
          ${r.gnd ? `<p class="eb-nota">Mediana: ${['ferrita', 'austenita'].filter(f => r.gnd.fases[f]).map(f => `${FASES[f].nome} ${sci(r.gnd.fases[f].mediana)}`).join(' · ')} m⁻²</p>` : ''}
        </figure>
        <div class="eb-chart eb-ecd">
          <p class="eb-ecd-t">Tamanho de grão · diâmetro de círculo equivalente (ECD)</p>
          ${tabelaECD(c)}
        </div>
      </div>
      </div>
      <p class="eb-nota">Frações sobre os pontos indexados. ${st.mag === 'baixa' ? `Com passo de ${br(r.passo_um, 2)} µm, partículas de σ menores que o passo não são resolvidas: a fração de σ tende a ser subestimada.` : `Campo pequeno: frações locais, não representam a amostra inteira.`}</p>`;
    corpo.querySelectorAll('.eb-plot').forEach(p => ro.observe(p));
    desenhar(c);
  }

  function kamSeries(r, off) {
    const k = r.kam; if (!k) return [];
    return ['austenita', 'ferrita', 'sigma', 'total'].filter(f => k[f]).map(f => ({ k: f, nome: FASES[f].nome, cor: FASES[f].cor, dash: FASES[f].dash, xs: k.centro, ys: k[f], on: !off.has(f) }));
  }
  function gndSeries(r, off) {
    const g = r.gnd; if (!g) return [];
    return ['austenita', 'ferrita', 'total'].filter(f => g.fases[f]).map(f => ({ k: f, nome: FASES[f].nome, cor: FASES[f].cor, dash: FASES[f].dash, xs: g.log10_centro, ys: g.fases[f].hist, on: !off.has(f) }));
  }
  // GND: eixo em log10(ρ); rótulos 10¹¹, 10¹², …; valores em notação científica
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const pot = (n) => '10' + String(n).split('').map(ch => SUP[ch] ?? ch).join('');
  const sci = (v) => { if (v == null) return '—'; const e = Math.floor(Math.log10(v)); return `${br(v / 10 ** e, 1)}×${pot(e)}`; };
  const GND_EIXO = { xlabel: 'Densidade de GND (m⁻², escala log)', ylabel: 'Fração de pontos', xmin: 11, xmax: 14, passoX: 1, passoY: .04,
    fmtX: (v) => pot(Math.round(v)), fmtXtip: (v) => `${sci(10 ** (v - .05))}–${sci(10 ** (v + .05))} m⁻²` };
  function ecdSeries(r, off) {
    const g = r.graos; if (!g) return [];
    return ['ferrita', 'austenita', 'sigma'].filter(f => g.fases[f]).map(f => ({ k: f, nome: FASES[f].nome, cor: FASES[f].cor, xs: g.fases[f].hist.map((_, i) => (i + .5) * g.bin_um), ys: g.fases[f].hist, on: !off.has(f) }));
  }
  // valores de tamanho de grão das duas magnificações (o 453× é o representativo: muito mais grãos)
  function tabelaECD(c) {
    const mags = ['baixa', 'alta'].filter(m => D[c][m].graos);
    const fs = ['ferrita', 'austenita', 'sigma'].filter(f => mags.some(m => D[c][m].graos.fases[f]));
    return `<table class="eb-ecd-tab">
      <thead><tr><th rowspan="2">Fase</th>${mags.map(m => `<th colspan="2">${magTxt(D[c][m])}</th>`).join('')}</tr>
        <tr>${mags.map(() => '<th>Grãos</th><th title="ECD médio ponderado pela área">ECD (µm)</th>').join('')}</tr></thead>
      <tbody>${fs.map(f => `<tr><td><i style="background:${FASES[f].cor}"></i>${FASES[f].nome}</td>${mags.map(m => { const g = D[c][m].graos.fases[f];
        return g ? `<td>${g.n}</td><td>${br(g.media_area, 1)}</td>` : '<td>—</td><td>—</td>'; }).join('')}</tr>`).join('')}</tbody>
    </table>
    <p class="eb-nota">ECD médio ponderado pela área. Valores do ${magTxt(D[c].baixa)} são os representativos; no ${magTxt(D[c].alta)} o campo (${D[c].alta.area_um ? br(D[c].alta.area_um[0], 0) + ' × ' + br(D[c].alta.area_um[1], 0) + ' µm' : ''}) contém poucos grãos.</p>`;
  }
  function ecdResumo(r) {
    const g = r.graos; if (!g) return '';
    return ['ferrita', 'austenita', 'sigma'].filter(f => g.fases[f]).map(f => `${FASES[f].nome}: ${g.fases[f].n} grãos, média ${br(g.fases[f].media_area, 1)} µm`).join(' · ');
  }
  const xmaxECD = (series) => { let m = 0; series.forEach(s => s.ys.forEach((v, i) => { if (v > 0.002) m = Math.max(m, s.xs[i] + 1); })); return Math.max(10, Math.ceil(m / 10) * 10); };

  function desenhar(c) {
    const sec = document.querySelector(`.slide[data-id="kit1-${c}-ebsd"]`), st = estado[c];
    if (!sec || !st) return;
    const r = D[c][st.mag];
    const bk = sec.querySelector(`[data-plot="gnd-${c}"]`);
    if (bk) grafico(bk, { series: gndSeries(r, st.gndOff), ...GND_EIXO });
  }

  document.addEventListener('click', (e) => {
    const m = e.target.closest('.eb-mag [data-mag]');
    if (m) { estado[m.dataset.c].mag = m.dataset.mag; preencher(m.dataset.c); return; }
    const l = e.target.closest('[data-leg]');
    if (l) {
      const [tipo, c] = l.dataset.leg.split('-');
      if (c === 'comp') { compLeg(tipo, l.dataset.k); return; }
      const off = estado[c][tipo === 'kam' ? 'kamOff' : tipo === 'gnd' ? 'gndOff' : 'ecdOff'];
      off.has(l.dataset.k) ? off.delete(l.dataset.k) : off.add(l.dataset.k);
      l.classList.toggle('on');
      desenhar(c);
    }
  });

  /* ---------- ampliar mapas (setas navegam entre os mapas da mesma condição e magnificação) ---------- */
  const lb = document.createElement('div');
  lb.className = 'lb eb-lb';
  lb.innerHTML = '<div class="lb-one"></div><p class="lb-cap"></p><button class="lb-close" type="button" aria-label="Fechar">✕</button>';
  document.body.appendChild(lb);
  let atual = null;
  function abrir(c, i) {
    const r = D[c][estado[c].mag], figs = Object.keys(FIG).filter(k => r.figuras[k]);
    i = (i + figs.length) % figs.length; atual = { c, i };
    const k = figs[i];
    lb.querySelector('.lb-one').innerHTML = `<img src="${esc(r.figuras[k].src)}" alt="${esc(figNome(r, k))}">`;
    lb.querySelector('.lb-cap').innerHTML = `<b>EBSD · ${esc(c)}% σ · ${magTxt(r)}</b> · ${esc(figNome(r, k))} · ${i + 1} / ${figs.length} <span class="lb-hint">← → para navegar · Esc para fechar</span>`;
    lb.classList.add('open');
  }
  const fechar = () => { lb.classList.remove('open'); atual = null; };
  lb.addEventListener('click', (e) => { if (!e.target.closest('img')) fechar(); });
  document.addEventListener('click', (e) => { const b = e.target.closest('.eb-map[data-c]'); if (b) abrir(b.dataset.c, +b.dataset.i); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open') || !atual) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.stopPropagation(); e.preventDefault(); abrir(atual.c, atual.i + (e.key === 'ArrowRight' ? 1 : -1)); }
  }, true);

  /* ---------- página de comparação 2 / 4 / 6 % ---------- */
  const comp = { mag: 'baixa', fase: 'total', faseEcd: 'ferrita', off: new Set() };   // fase: do GND
  function criarComp() {
    const ultimo = document.querySelector(`.slide[data-id="kit1-${conds[conds.length - 1]}-ebsd"]`);
    if (!ultimo) return null;
    const sec = document.createElement('section');
    sec.className = 'slide inner';
    sec.dataset.id = 'kit1-ebsd-comp';
    sec.dataset.title = 'Kit 1 · EBSD · Comparação';
    sec.innerHTML = `
      <header class="slide-head">
        <img class="logo-sm" src="assets/logo-lpts-claro.png" alt="LPTS">
        <a class="back" href="#kit1" data-goto="kit1">← Kit 1</a>
      </header>
      <div class="cond-top">
        <div>
          <p class="kicker">Kit 1 · EBSD</p>
          <h2>Comparação 2 · 4 · 6 % σ</h2>
        </div>
        <div class="cond-acts">
          <nav class="cond-tabs" aria-label="Condições">${conds.map(c => `<a href="#kit1-${c}-ebsd" data-goto="kit1-${c}-ebsd">${c}%</a>`).join('')}<a href="#kit1-ebsd-comp" data-goto="kit1-ebsd-comp" class="on">2 · 4 · 6%</a></nav>
        </div>
      </div>
      <div class="eb-body" id="eb-comp"></div>`;
    ultimo.after(sec);
    return sec;
  }
  function compLeg(tipo, k) { comp.off.has(k) ? comp.off.delete(k) : comp.off.add(k); renderComp(); }
  function renderComp() {
    const box = document.getElementById('eb-comp'); if (!box) return;
    const MEV = window.DADOS_KIT1 && window.DADOS_KIT1.condicoes;
    const mevDe = (c) => { const x = MEV && MEV.find(q => String(q.id) === String(c)); return x && x.mev ? x.mev.media : null; };
    const chips = (f, sel, opts) => opts.map(([v, t]) => `<button type="button" class="chip ${sel === v ? 'on' : ''}" data-comp="${f}" data-v="${v}">${t}</button>`).join('');
    box.innerHTML = `
      <div class="eb-top">
        <div class="f-grp"><span class="f-lbl">GND</span>${chips('mag', comp.mag, [['baixa', `${magTxt(D[conds[0]].baixa)} · baixa`], ['alta', `alta (${conds.map(c => magTxt(D[c].alta)).join(' / ')})`]])}</div>
        <div class="f-grp"><span class="f-lbl">Fase do GND</span>${chips('fase', comp.fase, ['total', 'ferrita', 'austenita'].map(f => [f, FASES[f].nome]))}</div>
      </div>
      ${legenda(conds.map(c => ({ k: c, nome: COND[c]?.nome || c + '%', cor: COND[c]?.cor || '#888', on: !comp.off.has(c) })), 'cond-comp')}
      <div class="eb-charts">
        <figure class="eb-chart"><figcaption>Distribuição de GND · ${FASES[comp.fase].nome} · ${comp.mag === 'baixa' ? 'baixa' : 'alta'} magnificação</figcaption>
          <div class="ch-chart eb-plot" data-plot="comp-gnd"><svg></svg><div class="ch-tip" hidden></div></div>
          <p class="eb-nota">Mediana: ${conds.map(c => { const g = D[c][comp.mag].gnd; return `${COND[c]?.nome || c + '%'} ${g && g.fases[comp.fase] ? sci(g.fases[comp.fase].mediana) : '—'}`; }).join(' · ')} m⁻². O GND depende do passo do mapa (passos: ${conds.map(c => { const g = D[c][comp.mag].gnd; return g ? br(g.passo_um, 3) : '—'; }).join(' / ')} µm): compare só mapas de mesmo passo.${D[2] && D[2].baixa.gnd && D[2].baixa.gnd.mapa !== D[2].baixa.mapa && comp.mag === 'baixa' ? ` No 2 % o GND é do mapa ${D[2].baixa.gnd.mapa} (mesmo passo do ${D[2].baixa.mapa}, que não tem GND exportado).` : ''}</p></figure>
        <figure class="eb-chart"><figcaption>Tamanho de grão (ECD médio) · ${magTxt(D[conds[0]].baixa)}</figcaption>
          <div class="ch-chart eb-plot" data-plot="comp-ecd"><svg></svg><div class="ch-tip" hidden></div></div>
          <p class="eb-nota">Média ponderada pela área dos grãos de cada fase, no mapa de baixa magnificação. Sobre cada barra o ECD médio; n = número de grãos.</p></figure>
      </div>
      <div class="k1-table-wrap eb-tab-wrap"><table class="k1-table eb-tab">
        <thead><tr><th>Condição</th><th>Mag.</th><th>Passo (µm)</th><th>Cobertura (%)</th><th>δ (%)</th><th>γ (%)</th><th>σ EBSD (%)</th><th>χ (%)</th><th>σ MEV (%)</th><th>GND mediana δ / γ (m⁻²)</th><th title="Contornos de grão de alto ângulo (≥ 15°), sem interfaces entre fases">HAGB (%)</th></tr></thead>
        <tbody>${conds.map(c => ['baixa', 'alta'].map((m, j) => { const r = D[c][m], f = r.fases || {}, g = r.graos && r.graos.fases; return `<tr>
          ${j === 0 ? `<td rowspan="2" class="c-cond"><i class="sw" style="background:${COND[c]?.cor}"></i> ${c}% σ</td>` : ''}
          <td>${magTxt(r)}</td><td>${br(r.passo_um, 3)}</td><td>${br(r.cobertura, 0)}</td>
          <td>${br(f.ferrita, 1)}</td><td>${br(f.austenita, 1)}</td><td class="en">${br(f.sigma, 2)}</td><td>${f.chi != null ? br(f.chi, 2) : '—'}</td>
          ${j === 0 ? `<td rowspan="2">${br(mevDe(c), 2)}</td>` : ''}
          <td>${r.gnd ? `${sci(r.gnd.fases.ferrita?.mediana)} / ${sci(r.gnd.fases.austenita?.mediana)}` : '—'}</td>
          <td>${r.contornos ? br(r.contornos.alto, 1) : '—'}</td></tr>`; }).join('')).join('')}</tbody>
      </table></div>
      <p class="eb-nota">GND: mediana da densidade por pixel (depende do passo do mapa; no 2 % · 453× vem do mapa 02, de mesmo passo). HAGB: fração do comprimento de contornos de grão (mesma fase: δ/δ, γ/γ, σ/σ) com desorientação ≥ 15°; interfaces δ/γ e com σ não entram. No campo de alta magnificação há poucos contornos de grão. σ MEV = média da quantificação BSE do Kit 1. Frações de EBSD sobre pontos indexados; na baixa magnificação a σ é subestimada (passo maior que as partículas) e na alta o campo é local.</p>`;
    box.querySelectorAll('.eb-plot').forEach(p => ro.observe(p));
    desenharComp();
  }
  function desenharComp() {
    const box = document.getElementById('eb-comp'); if (!box) return;
    const sk = conds.map(c => { const g = D[c][comp.mag].gnd; const h = g && g.fases[comp.fase]; return { k: c, nome: COND[c]?.nome, cor: COND[c]?.cor, xs: h ? g.log10_centro : [], ys: h ? h.hist : [], on: !comp.off.has(c) }; });
    grafico(box.querySelector('[data-plot="comp-gnd"]'), { series: sk, ...GND_EIXO });
    barrasECD(box.querySelector('[data-plot="comp-ecd"]'));
  }
  /* barras agrupadas: fase (δ, γ, σ) no eixo x, uma barra por condição; altura = ECD médio (baixa magnificação) */
  function barrasECD(box) {
    if (!box) return;
    const svg = box.querySelector('svg'), tip = box.querySelector('.ch-tip');
    const W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = '';
    const fs = ['ferrita', 'austenita', 'sigma'], cs = conds.filter(c => !comp.off.has(c));
    const val = (c, f) => { const g = D[c].baixa.graos; return g && g.fases[f] ? g.fases[f] : null; };
    const M = { l: 64, r: 12, t: 14, b: 40 }, iw = W - M.l - M.r, ih = H - M.t - M.b;
    let ymax = Math.max(1, ...cs.flatMap(c => fs.map(f => val(c, f)?.media_area || 0)));
    const py = ymax > 50 ? 20 : ymax > 20 ? 10 : 5;
    ymax = Math.ceil(ymax * 1.22 / py) * py;                     // folga para os rótulos sobre as barras
    const y = (v) => M.t + ih - v / ymax * ih;
    const el = (tag, a, p = svg) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
    const g0 = el('g', { class: 'ax' });
    for (let v = 0; v <= ymax + 1e-9; v += py) {
      if (v === 0) el('line', { x1: M.l, x2: M.l + iw, y1: y(v), y2: y(v), class: 'base' }, g0);   // sem linhas de grade
      el('text', { x: M.l - 8, y: y(v) + 4, 'text-anchor': 'end' }, g0).textContent = br(v, 0);
    }
    el('text', { x: 16, y: M.t + ih / 2, 'text-anchor': 'middle', class: 'ttl', transform: `rotate(-90 16 ${M.t + ih / 2})` }, g0).textContent = 'ECD médio (µm)';
    const gw = iw / fs.length, bw = Math.min(46, (gw * 0.78) / Math.max(1, cs.length));
    const pts = [];
    fs.forEach((f, gi) => {
      const cx = M.l + gw * (gi + 0.5);
      el('text', { x: cx, y: M.t + ih + 24, 'text-anchor': 'middle', class: 'ttl', style: `fill:${FASES[f].cor};font-weight:700;font-size:15px` }, g0).textContent = FASES[f].nome;
      cs.forEach((c, k) => {
        const v = val(c, f); if (!v) return;
        const x0 = cx + (k - cs.length / 2) * bw;
        const r = el('rect', { x: x0 + 2, y: y(v.media_area), width: bw - 4, height: Math.max(1, y(0) - y(v.media_area)), fill: COND[c]?.cor || '#888', rx: 2 });
        // valor sobre a barra; nº de grãos dentro dela (ou acima do valor, se a barra for baixa)
        const fz = bw >= 40 ? 13 : 11, alta = y(0) - y(v.media_area) > fz * 2.4;
        el('text', { x: x0 + bw / 2, y: y(v.media_area) - (alta ? 5 : 5 + fz + 2), 'text-anchor': 'middle', style: `font-size:${fz}px;fill:#1f262d;font-weight:600` }).textContent = br(v.media_area, 1);
        el('text', { x: x0 + bw / 2, y: alta ? y(v.media_area) + fz + 4 : y(v.media_area) - 5, 'text-anchor': 'middle', style: `font-size:${fz - 2}px;fill:${alta ? '#fff' : '#6b7680'}` }).textContent = `n=${v.n}`;
        pts.push({ r, X: x0 + bw / 2, Y: y(v.media_area), c, f, v });
      });
    });
    box.onpointermove = (e) => {
      const p = pts.find(q => q.r === e.target);
      if (!p) { tip.hidden = true; return; }
      tip.innerHTML = `<b>${esc(COND[p.c]?.nome || p.c + '%')} · ${FASES[p.f].nome}</b><br>ECD médio <span class="tv">${br(p.v.media_area, 1)} µm</span> · ${p.v.n} grãos`;
      tip.hidden = false;
      tip.style.left = Math.min(Math.max(p.X, 90), box.clientWidth - 90) + 'px';
      tip.style.top = p.Y + 'px';
    };
    box.onpointerleave = () => { tip.hidden = true; };
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#eb-comp [data-comp]');
    if (!b) return;
    comp[b.dataset.comp] = b.dataset.v; renderComp();
  });

  // funções reaproveitadas pelo EBSD do Como Recebido (js/cr-ebsd.js)
  window.EBSD_UTIL = { grafico, legenda, GND_EIXO, sci, br, esc, FASES, magTxt };

  /* ---------- inicialização ---------- */
  conds.forEach(preencher);
  const compSec = criarComp();
  if (compSec) renderComp();
})();
