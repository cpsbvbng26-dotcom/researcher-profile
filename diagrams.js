/**
 * 図解（2026-12-01）。目録の地図と始めた時期、黄金比の窓の結果の地図と次元の曲線。
 *
 * **数は全部、設定ファイルから出す。**手で並べない。
 * - 目録の地図と始めた時期：catalog.json（作品・種類・状態・続き・最初のコミットの日付）。
 * - 窓の結果の地図：δ の範囲と、その範囲を決めた命題。golden-window.js が頁に出す文と同じ区切り。
 * - 次元の曲線：data/gw-dimension.json（golden-window-resolution の figshare/dataset/prop9_dimension.csv の写し）。
 *   点ごとに、Σ_{n∈A} δ^{n s} = 1 の根 s をここで二分法で解き直し、写しの値と突き合わせる。
 *
 * 決まり
 * - 形は直線・長方形・円・道だけ。字形・写真・他所の図案を使わない。
 * - 色は頁の変数（--accent・--text・--muted・--faint・--line・--line-soft・--card）だけ。新しい色を作らない。
 * - どの図にも <title> と <desc> を置き、図の下に字の説明を置く。図が無くても本文は読める。
 */
'use strict';

const PHI = (1 + Math.sqrt(5)) / 2;
const r1 = (v) => Math.round(v * 10) / 10;
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ------------------------------------------------------------ 見た目 */

function css() {
  return '.dg{margin:1.4rem 0 2rem;padding:1.1rem 1.2rem 1rem;background:var(--card);border:1px solid var(--line-soft);'
    + 'border-radius:var(--radius-md);box-shadow:var(--shadow-float)}'
    + '.dg-scroll{overflow-x:auto;overscroll-behavior-x:contain}'
    + '.dg-scroll:focus-visible{outline:2px solid var(--accent);outline-offset:3px}'
    + '.dg svg{display:block;width:100%;height:auto}'
    + '.dg-wide svg{min-width:34rem}'
    + '.dg-xl svg{min-width:56rem}'
    + '.dg figcaption{margin-top:.7rem;font-size:var(--fs-sm);line-height:1.8;color:var(--muted)}'
    + '.dg text{fill:var(--text);font-size:13px}'
    + '.dg .dg-s{fill:var(--muted);font-size:11.5px}'
    + '.dg .dg-h{font-weight:600;font-size:13.5px}'
    + '.dg .dg-axis,.dg .dg-tick{stroke:var(--line);stroke-width:1}'
    + '.dg .dg-grid{stroke:var(--line-soft);stroke-width:1}'
    + '.dg .dg-edge{fill:none;stroke:var(--accent);stroke-width:1.6}'
    + '.dg .dg-node{fill:var(--card);stroke:var(--line);stroke-width:1}'
    + '.dg .st-running{fill:var(--accent)}'
    + '.dg .st-revising{fill:var(--accent);fill-opacity:.55}'
    + '.dg .st-maintenance{fill:var(--muted)}'
    + '.dg .st-frozen{fill:var(--card);stroke:var(--faint);stroke-width:1.6}'
    + '.dg .dg-band{fill:var(--line-soft)}'
    + '.dg .dg-win{fill:var(--accent);fill-opacity:.18;stroke:var(--accent);stroke-width:1}'
    + '.dg .dg-line{fill:none;stroke:var(--accent);stroke-width:2}'
    + '.dg .dg-pt{fill:var(--accent)}'
    + '.dg .dg-open{fill:var(--card);stroke:var(--accent);stroke-width:1.6}'
    + '.dg .dg-split{stroke:var(--accent);stroke-width:1.4;stroke-dasharray:4 3}'
    + '@media print{.dg{box-shadow:none;border-color:var(--line);break-inside:avoid}.dg-scroll{overflow:visible}.dg-wide svg,.dg-xl svg{min-width:0}}';
}

/* wide：狭い画面では横に送る（34rem）。'xl'：目録の幅の広い図（56rem）。 */
function figure(id, svg, caption, wide) {
  const inner = wide
    ? `<div class="dg-scroll" tabindex="0" role="region" aria-labelledby="${id}-c">${svg}</div>`
    : svg;
  return `<figure class="dg${wide === 'xl' ? ' dg-xl' : wide ? ' dg-wide' : ''}" id="${id}">${inner}<figcaption id="${id}-c">${caption}</figcaption></figure>`;
}

function svgOpen(id, w, h, title, desc) {
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}-t ${id}-d" data-diagram="${id}">`
    + `<title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc)}</desc>`;
}

/* ------------------------------------------------------------ 目録の地図 */

const T = {
  ja: {
    mapTitle: '作品の地図', mapCap: (n, e) => `作品 ${n} 件を種類ごとの列に並べ、印の濃さで状態を示しています。曲線は、ある作品が別の作品の続きであることを示し、${e} 本あります。下の表が同じ中身を字で持っています。`,
    status: { running: '動いている', revising: '直している', maintenance: '保守', frozen: '凍結' },
    tlTitle: '始めた時期', tlCap: (a, b, c) => `作品を、置いたリポジトリの最初のコミットの日付（無いものは記録の日付）に打っています。点線から右が学部二年次（2026 年 10 月から）です。学部一年次に始めたものが ${a} 件、二年次が ${b} 件、日付を確かめていないものが ${c} 件です。`,
    first: '学部一年次', second: '学部二年次',
  },
  en: {
    mapTitle: 'Map of the works', mapCap: (n, e) => `The ${n} works stand in one column per type; the depth of each mark shows its status. Each curve shows that one work continues another; there are ${e}. The table below carries the same content in words.`,
    status: { running: 'running', revising: 'revising', maintenance: 'maintenance', frozen: 'frozen' },
    tlTitle: 'When each work began', tlCap: (a, b, c) => `Each work is placed at the first commit of the repository that holds it (or at its recorded date). Right of the dotted line is the second undergraduate year (from October 2026). Begun in the first year: ${a}; in the second: ${b}; date not checked: ${c}.`,
    first: 'first year', second: 'second year',
  },
};

/* 札の字。題の頭（コロンやダッシュの前）を取り、字の幅（全角を 2、半角を 1）で n までに切る。 */
function short(s, n) {
  let t = String(s).replace(/^The /, '').split(/[:：]| — | ―― |——|――/)[0].trim().replace('Trinity-Infinity Framework, Series', 'Trinity-Infinity');
  const w = (c) => (/[\u3000-\u9fff\uff00-\uffef]/.test(c) ? 2 : 1);
  let out = '', used = 0;
  for (const c of t) { if (used + w(c) > n) return out.replace(/[\s、,]+$/, '') + '…'; out += c; used += w(c); }
  return out;
}

/* 続き（continues）の書き方は作品の題の頭。題か英語の題がそれで始まる作品を、続けた先とする。 */
function continuesTargets(src, w) {
  const key = String(w.continues || '').trim().replace(/^The /, '');
  if (!key) return [];
  const head = (t) => String(t || '').replace(/^The /, '');
  const hit = src.works.filter((v) => v.id !== w.id && [v.title, v.titleEn].some((t) => t && head(t).startsWith(key)));
  /* 同じ名で始まる作品が種類をまたぐとき（記録の写しと本体など）は、同じ種類のほうを続けた先とする。 */
  const same = hit.filter((v) => v.type === w.type);
  return same.length ? same : hit;
}

function worksMap(src, lang) {
  const t = T[lang], en = lang === 'en';
  const types = src.types.map((ty) => ({ id: ty.id, name: en ? ty.en : ty.ja, works: src.works.filter((w) => w.type === ty.id) }));
  const colW = 200, top = 58, rowH = 40, left = 16;
  const W = left * 2 + colW * types.length;
  const rows = Math.max(...types.map((ty) => ty.works.length));
  const H = top + rows * rowH + 46;
  const pos = {};
  types.forEach((ty, c) => ty.works.forEach((w, r) => { pos[w.id] = { x: left + c * colW + 10, y: top + r * rowH, c }; }));
  const edges = [];
  src.works.forEach((w) => {
    const to = continuesTargets(src, w);
    if (!w.continues) return;
    if (!to.length) throw new Error('続けた先が見つかりません: ' + w.id + ' → ' + w.continues);
    const a = pos[w.id], ys = to.map((v) => pos[v.id].y), b = pos[to[0].id];
    const by = (Math.min(...ys) + Math.max(...ys)) / 2 + 13, ay = a.y + 13;
    let d;
    if (b.c === a.c) {
      /* 同じ列の続き：右へ張り出す弧。 */
      const xr = a.x + colW - 26, bulge = xr + 18;
      d = `M${r1(xr)} ${r1(ay)} C ${r1(bulge)} ${r1(ay)}, ${r1(bulge)} ${r1(by)}, ${r1(xr)} ${r1(by)}`;
    } else {
      const x1 = a.x, x2 = b.x + colW - 26, mx = (x1 + x2) / 2;
      d = `M${r1(x1)} ${r1(ay)} C ${r1(mx)} ${r1(ay)}, ${r1(mx)} ${r1(by)}, ${r1(x2)} ${r1(by)}`;
    }
    edges.push(`<path class="dg-edge" d="${d}" data-edge="${esc(w.id)}"/>`);
  });
  const out = [svgOpen('dg-works', W, H, t.mapTitle, t.mapCap(src.works.length, edges.length))];
  types.forEach((ty, c) => {
    const x = left + c * colW;
    out.push(`<text class="dg-h" x="${x + 10}" y="30">${esc(ty.name)}</text>`);
    out.push(`<line class="dg-grid" x1="${x + 6}" y1="40" x2="${x + colW - 12}" y2="40"/>`);
  });
  out.push(...edges);
  src.works.forEach((w) => {
    const p = pos[w.id], label = short(en && w.titleEn ? w.titleEn : w.title, 22);
    out.push(`<g data-work="${esc(w.id)}"><title>${esc(en && w.titleEn ? w.titleEn : w.title)}（${esc(t.status[w.status] || w.status)}）</title>`
      + `<rect class="dg-node" x="${p.x}" y="${p.y}" width="${colW - 26}" height="26" rx="6"/>`
      + `<circle class="st-${esc(w.status)}" cx="${p.x + 12}" cy="${p.y + 13}" r="5"/>`
      + `<text x="${p.x + 24}" y="${p.y + 17.5}">${esc(label)}</text></g>`);
  });
  /* 凡例 */
  let lx = left + 10;
  Object.keys(t.status).forEach((k) => {
    out.push(`<circle class="st-${k}" cx="${lx}" cy="${H - 20}" r="5"/><text class="dg-s" x="${lx + 10}" y="${H - 16}">${esc(t.status[k])}</text>`);
    lx += 34 + [...t.status[k]].reduce((n, c) => n + (/[\u3000-\u9fff]/.test(c) ? 13 : 7), 0);
  });
  out.push('</svg>');
  return { svg: out.join(''), nodes: src.works.length, edges: edges.length, caption: t.mapCap(src.works.length, edges.length) };
}

/* ------------------------------------------------------------ 始めた時期 */

function begunTimeline(src, lang, begunOf) {
  const t = T[lang];
  const dated = src.works.map((w) => ({ w, b: begunOf(w) })).filter((x) => x.b.date);
  const undated = src.works.length - dated.length;
  const ms = (d) => Date.parse(d + 'T00:00:00Z');
  const d0 = ms('2026-06-01'), d1 = ms('2027-01-01');
  const W = 960, H = 210, x0 = 40, x1 = W - 24, base = 150;
  const X = (d) => x0 + (ms(d) - d0) / (d1 - d0) * (x1 - x0);
  const out = [svgOpen('dg-begun', W, H, t.tlTitle, '')];
  out.push(`<line class="dg-axis" x1="${x0}" y1="${base}" x2="${x1}" y2="${base}"/>`);
  for (let m = 6; m <= 13; m++) {
    const y = m > 12 ? 2027 : 2026, mm = m > 12 ? 1 : m, d = `${y}-${String(mm).padStart(2, '0')}-01`, x = r1(X(d));
    out.push(`<line class="dg-tick" x1="${x}" y1="${base}" x2="${x}" y2="${base + 6}"/><text class="dg-s" x="${x}" y="${base + 22}" text-anchor="middle">${y}-${String(mm).padStart(2, '0')}</text>`);
  }
  const split = r1(X(src.years.secondYearFrom));
  out.push(`<line class="dg-split" x1="${split}" y1="24" x2="${split}" y2="${base + 30}"/>`);
  out.push(`<text class="dg-s" x="${split - 8}" y="20" text-anchor="end">${esc(t.first)}</text><text class="dg-s" x="${split + 8}" y="20">${esc(t.second)}</text>`);
  /* 同じ日の作品は上に積む。 */
  const stack = {};
  let a = 0, b = 0;
  dated.sort((p, q) => (p.b.date < q.b.date ? -1 : p.b.date > q.b.date ? 1 : p.w.id < q.w.id ? -1 : 1)).forEach(({ w, b: bg }) => {
    const k = bg.date, n = (stack[k] = (stack[k] || 0) + 1);
    if (bg.period === 'first') a++; else b++;
    const x = r1(X(k)) + ((n - 1) % 2) * 10, y = base - 10 - Math.floor((n - 1) / 2) * 11;
    out.push(`<circle class="st-${esc(w.status)}" cx="${x}" cy="${y}" r="5" data-begun="${esc(w.id)}" data-date="${esc(k)}"><title>${esc(w.title)}（${esc(k)}）</title></circle>`);
  });
  out.push('</svg>');
  const cap = t.tlCap(a, b, undated);
  return { svg: out.join('').replace('<desc id="dg-begun-d"></desc>', `<desc id="dg-begun-d">${esc(cap)}</desc>`), first: a, second: b, undated, caption: cap };
}

/* ------------------------------------------------------------ 窓の結果の地図 */

/* δ の範囲と、それを決めた命題。golden-window.js の頁の文（TXT）と同じ区切りである（check_build が突き合わせる）。 */
const GW_REGIONS = [
  { from: 0.45, to: 0.5, prop: '4', ja: ['何も', '保てない'], en: ['nothing', 'kept'] },
  { from: 0.5, to: 1 / PHI, prop: '5', ja: ['δ と 1 の', '二点だけ'], en: ['two points:', 'δ and 1'] },
  { from: 1 / PHI, to: 2 / 3, prop: '6・8・9', ja: ['次元は正、長さは 0、', '次元は 0 から 1 へ増える'], en: ['positive dimension, length zero,', 'dimension rising from 0 to 1'] },
  { from: 2 / 3, to: 0.75, prop: '5', ja: ['1 − δ から 1 まで', 'すべて'], en: ['all of', '[1 − δ, 1]'] },
];

function gwRegions(lang) {
  const en = lang === 'en';
  const W = 640, H = 250, x0 = 24, x1 = W - 24, LO = 0.45, HI = 0.75;
  const X = (d) => x0 + (d - LO) / (HI - LO) * (x1 - x0);
  const title = en ? 'Where each result sits on the δ axis' : '結果が δ の軸のどこに当たるか';
  const cap = en
    ? 'The discount factor δ runs left to right. Each band names what can be kept there and the proposition that proves it; the shaded band is the window 1/φ < δ < 2/3. At δ = 1/φ exactly, Proposition 5 gives a countably infinite set. Part (a) of the conjecture is Proposition 8, part (b) is Proposition 9.'
    : '割引因子 δ を左から右へ取っています。帯ごとに、そこで保てるものと、それを証明した命題を書いています。色の付いた帯が窓 1/φ < δ < 2/3 です。δ = 1/φ ちょうどでは、命題 5 が可算無限の集合を与えます。予想の (a) は命題 8、(b) は命題 9 です。';
  const out = [svgOpen('dg-gw-regions', W, H, title, cap)];
  GW_REGIONS.forEach((g, i) => {
    const a = X(g.from), b = X(g.to), win = Math.abs(g.from - 1 / PHI) < 1e-12;
    out.push(`<rect class="${win ? 'dg-win' : 'dg-band'}" x="${r1(a)}" y="40" width="${r1(b - a)}" height="64" data-region="${i}" data-from="${g.from.toFixed(6)}" data-to="${g.to.toFixed(6)}"/>`);
    const cx = r1((a + b) / 2);
    if (win) {
      /* 窓は狭いので、字は帯の下に出し、帯から線を引く。 */
      out.push(`<line class="dg-tick" x1="${cx}" y1="104" x2="${cx}" y2="150"/>`);
      out.push(`<text class="dg-h" x="${cx}" y="168" text-anchor="middle">${en ? 'Props.' : '命題'} ${esc(g.prop)}</text>`);
      (en ? g.en : g.ja).forEach((ln, k) => out.push(`<text class="dg-s" x="${cx}" y="${186 + k * 16}" text-anchor="middle">${esc(ln)}</text>`));
    } else {
      out.push(`<text class="dg-h" x="${cx}" y="64" text-anchor="middle">${en ? 'Prop.' : '命題'} ${esc(g.prop)}</text>`);
      (en ? g.en : g.ja).forEach((ln, k) => out.push(`<text class="dg-s" x="${cx}" y="${81 + k * 15}" text-anchor="middle">${esc(ln)}</text>`));
    }
  });
  out.push(`<line class="dg-axis" x1="${x0}" y1="104" x2="${x1}" y2="104"/>`);
  [[0.45, '0.45'], [0.5, '1/2'], [1 / PHI, '1/φ'], [2 / 3, '2/3'], [0.75, '0.75']].forEach(([d, s]) => {
    const x = r1(X(d));
    out.push(`<line class="dg-tick" x1="${x}" y1="104" x2="${x}" y2="110"/><text class="dg-s" x="${x}" y="30" text-anchor="middle">${s}</text>`);
  });
  out.push(`<text class="dg-s" x="${r1((x0 + x1) / 2)}" y="${H - 6}" text-anchor="middle">${en ? 'conjecture (a) = Prop. 8, (b) = Prop. 9' : '予想の (a) は命題 8、(b) は命題 9'}</text>`);
  out.push('</svg>');
  return { svg: out.join(''), regions: GW_REGIONS.length, caption: cap };
}

/* ------------------------------------------------------------ 次元の曲線 */

/* Σ_{n∈A} δ^{n s} = 1 の根 s。左辺は s について狭義に減るので二分法で解く。 */
function dimension(delta, A) {
  let lo = 0, hi = 1;
  const f = (s) => A.reduce((acc, n) => acc + Math.pow(delta, n * s), 0) - 1;
  for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
  return (lo + hi) / 2;
}

function gwDimension(lang, data) {
  const en = lang === 'en';
  const W = 640, H = 300, x0 = 56, x1 = W - 24, y0 = 250, y1 = 26;
  const LO = 1 / PHI, HI = 2 / 3;
  const X = (d) => x0 + (d - LO) / (HI - LO) * (x1 - x0);
  const Y = (s) => y0 - s * (y0 - y1);
  /* partial の行（A を一部しか挙げていない行）は、挙げた n だけでは根が合わないので打たない。 */
  const pts = data.rows.filter((r) => !r.partial).map((r) => ({ delta: r.delta, A: r.A, s: dimension(r.delta, r.A), copy: r.dim }));
  const skipped = data.rows.filter((r) => r.partial).map((r) => r.delta);
  const title = en ? 'The dimension of the kept set inside the window' : '窓の中で、保てる集合の次元';
  const cap = en
    ? `Filled points: the dimension at ${pts.length} values of δ, each the root s of Σ δ^(ns) = 1 over the listed n, solved again on this page's build and matched with the dataset${skipped.length ? ` (the dataset's row at δ = ${skipped.join(', ')} lists only part of the set of n, so it is not plotted)` : ''}. Open circles: the limits 0 at δ → 1/φ and 1 at δ → 2/3 (Proposition 9). The segments between points only guide the eye.`
    : `塗った点は、δ の ${pts.length} 個の値での次元です。どれも、挙げた n について Σ δ^(ns) = 1 を満たす根 s で、この頁を作るときに解き直し、データの値と突き合わせています${skipped.length ? `（データの δ = ${skipped.join('、')} の行は n を一部しか挙げていないので、打っていません）` : ''}。白い円は、δ → 1/φ で 0、δ → 2/3 で 1 という極限です（命題 9）。点を結ぶ線は目の助けで、計算した値ではありません。`;
  const out = [svgOpen('dg-gw-dim', W, H, title, cap)];
  [0, 0.25, 0.5, 0.75, 1].forEach((s) => {
    const y = r1(Y(s));
    out.push(`<line class="dg-grid" x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/><text class="dg-s" x="${x0 - 10}" y="${y + 4}" text-anchor="end">${s}</text>`);
  });
  out.push(`<line class="dg-axis" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><line class="dg-axis" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}"/>`);
  [[LO, '1/φ'], [0.63, '0.63'], [0.64, '0.64'], [0.65, '0.65'], [HI, '2/3']].forEach(([d, s]) => {
    const x = r1(X(d));
    out.push(`<line class="dg-tick" x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + 6}"/><text class="dg-s" x="${x}" y="${y0 + 22}" text-anchor="middle">${s}</text>`);
  });
  out.push(`<text class="dg-s" x="${(x0 + x1) / 2}" y="${H - 2}" text-anchor="middle">δ</text>`);
  out.push(`<text class="dg-s" x="18" y="${y1 - 8}">${en ? 'dimension' : '次元'}</text>`);
  const chain = [{ delta: LO, s: 0 }, ...pts, { delta: HI, s: 1 }];
  out.push(`<path class="dg-line" d="${chain.map((p, i) => (i ? 'L' : 'M') + r1(X(p.delta)) + ' ' + r1(Y(p.s))).join(' ')}"/>`);
  out.push(`<circle class="dg-open" cx="${r1(X(LO))}" cy="${r1(Y(0))}" r="5"/><circle class="dg-open" cx="${r1(X(HI))}" cy="${r1(Y(1))}" r="5"/>`);
  pts.forEach((p) => out.push(`<circle class="dg-pt" cx="${r1(X(p.delta))}" cy="${r1(Y(p.s))}" r="4.5" data-delta="${p.delta}" data-s="${p.s.toFixed(6)}"><title>δ = ${p.delta}: s = ${p.s.toFixed(6)}（n ∈ {${p.A.join(', ')}}）</title></circle>`));
  out.push('</svg>');
  return { svg: out.join(''), points: pts, skipped, caption: cap };
}

module.exports = { css, figure, worksMap, begunTimeline, gwRegions, gwDimension, dimension, continuesTargets, GW_REGIONS, PHI };
