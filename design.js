/**
 * 作者のサイトの意匠（2026-11-14）。
 *
 * **数は全部ここに置く。**帯・節の飾り・年表の棒・ロゴの寸法は、どれもこのファイルの数から描く。
 * build.js はここを呼んで頁に入れる。検査（check_build.js、cpsbvbng26-dotcom の check_ecosystem.js）も
 * ここを呼び、頁に入った SVG が同じ数から描いたものと一字一句同じかを見る。
 *
 * 決まり
 * - 飾りの形は長方形と多角形だけで描く。字形・写真・他所の図案を使わない。
 *   ロゴ（favicon.svg）は 2026-12-07 から竜と剣の紋章で、道（path）も使う。字形・写真・他所の図案は使わない。
 * - 書体は端末にあるものだけ。字のファイルを置かず、外から読まない。
 * - 色は二組だけ。頁の指し色（--accent）と、ロゴそのものの二色（墨 #16161a・金 #b08d57）である。
 *   ロゴの二色は明暗どちらでも同じにする。ロゴが明暗で色を変えないのと同じである。
 * - 飾りは読み上げない（aria-hidden）。飾りが無くても、CSS が無くても、本文はそのまま読める。
 * - どの学校・機関の標章や色にも似せない。
 *
 * 当てるのは、設定の siteUrl が SITE で始まる頁だけである（作者のサイト）。
 * 予想のサイト（golden-window-conjecture.vercel.app）は重ねる設定で siteUrl が変わるので当たらず、
 * 生成物は一字一句前と同じになる（横断の検査がそこを照らしている）。
 */
'use strict';

const SITE = 'https://cpsbvbng26-dotcom.vercel.app/';

/* 銘の寸法。2026-12-06 までのロゴ（T と N を組んだ図形）の数である。
 * 2026-12-07 にロゴを竜と剣の紋章に替えた。頁の銘と飾りの比は、この数のまま残す。 */
const LOGO = {
  size: 48, radius: 9, ink: '#16161a', gold: '#b08d57',
  frame: { inset: 7, stroke: 3, radius: 2 },
  bars: [[12.5, 14, 10, 3.6], [15.7, 14, 3.6, 20], [24.5, 14, 3.4, 20], [32.1, 14, 3.4, 20]],
  slant: [[24.5, 14], [27.9, 14], [35.5, 34], [32.1, 34]],
  title: 'Takuya Nemoto',
};

/* 枠の太さと内寸の比。飾りの小さな枠は、ロゴの枠と同じ比で描く。 */
const FRAME_RATIO = LOGO.frame.stroke / (LOGO.size - 2 * LOGO.frame.inset);   // 3 / 34

const r2 = (v) => Math.round(v * 100) / 100;

/* ロゴ。竜と剣の紋章（2026-12-07）。盾の中に、後ろ脚で立つ竜が前脚で剣を握る。240 の格子で描く。
 * cpsbvbng26-dotcom/favicon.svg と一字一句同じである（横断の検査が突き合わせる）。
 * 予想のサイトの紋章（trinity-operator/site/favicon.svg）も、同じ形を紺の地で描く（golden-window-design.js）。 */
const CREST = {
  size: 240,
  shield: 'M30 22H210V112C210 168 172 202 120 222C68 202 30 168 30 112Z',
  border: 9,
  art: 'translate(122 117) scale(.72) translate(-147 -121)',
  dragon: 'M64 50L96 38L110 34L148 6L124 36L162 20L132 44C140 56 140 74 150 88C154 94 158 97 162 98C166 82 170 68 178 56L228 10C220 26 218 36 224 46L238 46C224 56 220 68 226 80L236 86C220 92 212 102 214 114L220 122C204 120 192 124 186 132C190 144 190 156 186 164C204 174 226 190 224 210C222 226 204 234 186 228L176 236L174 222L162 226L170 214C184 218 204 218 206 206C208 192 196 184 180 182L178 192C176 200 172 206 168 210L162 214L150 216L156 211L144 210L156 206L162 202C164 194 160 186 154 180C146 174 140 166 138 156L120 152L102 154L96 150L104 147L96 143L112 141C122 140 128 134 130 128L118 120L100 122L94 118L102 114L94 110L110 108C120 106 126 102 128 96C122 88 116 78 112 66L98 68L88 72L82 68L74 70L68 64L80 60L70 56Z',
  ribs: 'M178 56L224 46M178 56L226 80M178 56L214 114',
  eye: 'M100 44L114 41L108 48Z',
  spines: 'M139 60L150 56L143 68ZM144 76L156 74L148 84ZM152 90L163 90L157 97Z',
  blade: 'M86 14L92 28V158H80V28Z',
  fuller: 'M86 28V158',
  guard: 'M56 156C66 160 106 160 116 156L112 166C102 163 70 163 60 166Z',
  grip: [82, 166, 8, 30],
  pommel: 'M86 196L95 206L86 216L77 206Z',
  steel: ['#ffffff', '#d9dfe8', '#8b95a7'],
};
/* t.flat があれば、濃淡（linearGradient）を置かず、地（f）・金（g）・鋼（b）を一色ずつで塗る。
 * 予想のサイトは頁と画像の重さに上限があり、画素の版を軽くするために平らな紋章を使う（2026-12-07）。 */
function crestSvg(t) {
  const C = CREST, id = (s) => t.prefix + s;
  const paint = (k) => (t.flat ? t.flat[k] : 'url(#' + id(k) + ')');
  const defs = t.flat ? '' : '<defs>'
    + '<linearGradient id="' + id('f') + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + t.field[0] + '"/><stop offset="1" stop-color="' + t.field[1] + '"/></linearGradient>'
    + '<linearGradient id="' + id('g') + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + t.metal[0] + '"/><stop offset="1" stop-color="' + t.metal[1] + '"/></linearGradient>'
    + '<linearGradient id="' + id('b') + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + C.steel[0] + '"/><stop offset=".5" stop-color="' + C.steel[1] + '"/><stop offset="1" stop-color="' + C.steel[2] + '"/></linearGradient>'
    + '</defs>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + C.size + ' ' + C.size + '">'
    + '<title>' + t.title + '</title>' + defs
    + '<path d="' + C.shield + '" fill="' + paint('f') + '" stroke="' + t.border + '" stroke-width="' + C.border + '" stroke-linejoin="round"/>'
    + '<g transform="' + C.art + '">'
    + '<path d="' + C.blade + '" fill="' + paint('b') + '"/><path d="' + C.fuller + '" stroke="' + C.steel[2] + '" stroke-width="1.2"/>'
    + '<path d="' + C.guard + '" fill="' + paint('g') + '"/>'
    + '<rect x="' + C.grip[0] + '" y="' + C.grip[1] + '" width="' + C.grip[2] + '" height="' + C.grip[3] + '" rx="2" fill="' + paint('g') + '"/>'
    + '<path d="' + C.pommel + '" fill="' + paint('g') + '"/>'
    + '<path d="' + C.dragon + '" fill="' + paint('g') + '" stroke="' + t.field[1] + '" stroke-width="2.2" stroke-linejoin="round"/>'
    + '<path d="' + C.ribs + '" stroke="' + t.field[1] + '" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>'
    + '<path d="' + C.eye + '" fill="' + t.field[1] + '"/>'
    + '<path d="' + C.spines + '" fill="' + paint('g') + '"/>'
    + '</g></svg>';
}

/* 作者のサイトの紋章の色。紅の地に金。 */
const CREST_COLORS = { title: 'Takuya Nemoto', prefix: 'tn-', field: ['#8f1022', '#3d0610'], metal: ['#ffe7a3', '#b8862b'], border: '#dcb65f' };

function logoSvg() {
  return crestSvg(CREST_COLORS);
}

/* 銘。最初の画面の右肩に、ロゴの枠と字の形を線の色で薄く置く。地の墨は敷かない。
 * 数はロゴと同じ（LOGO）。広い画面だけに出し、狭い画面では消す（CSS）。 */
function sealSvg() {
  const f = LOGO.frame, s = LOGO.size;
  return `<svg class="seal" viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" aria-hidden="true" focusable="false">`
    + `<rect x="${f.inset}" y="${f.inset}" width="${s - 2 * f.inset}" height="${s - 2 * f.inset}" rx="${f.radius}" class="seal-frame" stroke-width="${f.stroke}"/>`
    + LOGO.bars.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="seal-fill"/>`).join('')
    + `<polygon points="${LOGO.slant.map((p) => p.join(',')).join(' ')}" class="seal-fill"/>`
    + '</svg>';
}

/* 黄金比。帯の拍子と、最初の画面の図の比は、どちらもここから式で出す。数を手で並べない（2026-12-01）。 */
const PHI = (1 + Math.sqrt(5)) / 2;

/* フィボナッチ語。a → ab、b → a の置き換えを繰り返した語の頭 n 字。
 * a を 0、b を 1 と読むと 1 が続かない。底を黄金比 φ とする β 展開（β 変換 x ↦ φx mod 1）の桁の列が守る決まりと同じである。
 * 周期を持たず、どこを切っても長い拍（a）と短い拍（b）の数の比が φ に近づく。 */
function fibWord(n) {
  let w = 'a';
  while (w.length < n) w = w.replace(/[ab]/g, (c) => (c === 'a' ? 'ab' : 'a'));
  return w.slice(0, n);
}

/* 帯。頁のいちばん上に置く墨の帯で、ロゴの枠を小さくして一列に並べる。
 * 2026-12-01 から、枠の間はフィボナッチ語の拍子で刻む。長い拍（a）には枠を、短い拍（b）には菱形の点を置く。
 * 長い拍と短い拍の長さの比は φ である。型（pattern）の一周りは、語の頭 cells 字（フィボナッチ数）で、
 * その中の a と b の数もフィボナッチ数になる（21 と 13）。頁の幅に合わせて、この一周りを繰り返す。 */
const BAND = { height: 8, box: 4, short: 12, cells: 34, dot: 1.4 };

function bandCells() {
  const { short } = BAND;
  const long = short * PHI;
  let x = 0;
  return [...fibWord(BAND.cells)].map((c) => {
    const w = c === 'a' ? long : short;
    const cell = { kind: c, x, w };
    x += w;
    return cell;
  });
}

function bandSvg() {
  const { height: h, box, dot } = BAND;
  const cells = bandCells();
  const period = r2(cells.reduce((n, c) => n + c.w, 0));
  const sw = r2(Math.max(1, box * FRAME_RATIO * 2.5));
  const y = (h - box) / 2;
  const marks = cells.map((c) => {
    const cx = c.x + c.w / 2;
    return c.kind === 'a'
      ? `<rect x="${r2(cx - box / 2)}" y="${y}" width="${box}" height="${box}" fill="none" stroke-width="${sw}" class="band-gold-stroke"/>`
      : `<polygon points="${r2(cx - dot)},${h / 2} ${r2(cx)},${r2(h / 2 - dot)} ${r2(cx + dot)},${h / 2} ${r2(cx)},${r2(h / 2 + dot)}" class="band-gold-fill"/>`;
  }).join('');
  return `<svg class="band" width="100%" height="${h}" aria-hidden="true" focusable="false">`
    + `<defs><pattern id="band-frames" width="${period}" height="${h}" patternUnits="userSpaceOnUse">`
    + marks
    + '</pattern></defs>'
    + `<rect width="100%" height="${h}" class="band-ink"/>`
    + `<rect width="100%" height="${h}" fill="url(#band-frames)"/>`
    + '</svg>';
}

/* 窓。最初の画面の右に置く、黄金比の長方形を正方形で切り分けた図（2026-12-01）。
 * 横長の長方形（幅 φ、高さ 1 の比）から、左・上・右・下の順に正方形を切り取る。残りはいつも同じ比の長方形で、
 * 切り取る正方形の辺は一つごとに 1/φ 倍になる。正方形は小さいものほど濃く塗り、切り分けが寄っていく一点
 * （極）に菱形の点を置く。いちばん大きな正方形の中に、銘（ロゴの枠と字の形）が座る。
 * 円弧は引かない。形は長方形と多角形だけで、ロゴと同じ作り方である。 */
const GOLDEN = { height: 100, squares: 10, dot: 1.6 };
/* 正方形の塗りの濃さ。いちばん大きな正方形（銘が座る）はごく薄く、そこから一つごとに φ^(3/4) 倍ずつ濃くし、0.6 で止める。 */
const GOLDEN_SHADES = Array.from({ length: GOLDEN.squares }, (_, k) => Math.min(0.6, Math.round(0.035 * Math.pow(PHI, 0.75 * k) * 1000) / 1000));

function goldenSquares() {
  const H = GOLDEN.height;
  let x = 0, y = 0, w = H * PHI, h = H;
  const out = [];
  for (let k = 0; k < 60; k++) {
    let sq;
    switch (k % 4) {
      case 0: sq = [x, y, h]; x += h; w -= h; break;            /* 左を切る */
      case 1: sq = [x, y, w]; y += w; h -= w; break;            /* 上を切る */
      case 2: sq = [x + w - h, y, h]; w -= h; break;            /* 右を切る */
      default: sq = [x, y + h - w, w]; h -= w; break;           /* 下を切る */
    }
    out.push(sq);
  }
  return { squares: out.slice(0, GOLDEN.squares), pole: [x + w / 2, y + h / 2] };
}

function goldenSvg() {
  const H = GOLDEN.height, W = r2(H * PHI), d = GOLDEN.dot;
  const { squares, pole } = goldenSquares();
  const [px, py] = pole;
  return `<svg class="golden" viewBox="-1 -1 ${r2(W + 2)} ${H + 2}" aria-hidden="true" focusable="false">`
    + `<rect x="0" y="0" width="${W}" height="${H}" class="golden-edge"/>`
    + squares.map(([x, y, s], k) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(s)}" height="${r2(s)}" class="golden-sq golden-${k}"/>`).join('')
    + `<polygon points="${r2(px - d)},${r2(py)} ${r2(px)},${r2(py - d)} ${r2(px + d)},${r2(py)} ${r2(px)},${r2(py + d)}" class="golden-pole"/>`
    + '</svg>';
}

/* 節の飾り。見出しの下に置く。枠を一つ、そこから横へ棒を一本引く。
 * 長いもの（最初の画面の名前の下）と短いもの（節の見出しの下）の二つ。 */
const ORN = { height: 10, box: 9, gap: 4, bar: 1.5, short: 40, long: 96 };

function ornamentSvg(kind) {
  const w = kind === 'long' ? ORN.long : ORN.short;
  const { height: h, box, gap, bar } = ORN;
  const sw = r2(Math.max(1.5, box * FRAME_RATIO * 3));
  const o = sw / 2;
  return `<svg class="orn orn-${kind === 'long' ? 'long' : 'short'}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" focusable="false">`
    + `<rect x="${o}" y="${r2((h - box) / 2 + o)}" width="${r2(box - sw)}" height="${r2(box - sw)}" class="orn-frame" stroke-width="${sw}"/>`
    + `<rect x="${r2(box + gap)}" y="${r2((h - bar) / 2)}" width="${r2(w - box - gap)}" height="${bar}" class="orn-bar"/>`
    + `<polygon points="${r2(box / 2 - 1.5)},${h / 2} ${r2(box / 2)},${r2(h / 2 - 1.5)} ${r2(box / 2 + 1.5)},${h / 2} ${r2(box / 2)},${r2(h / 2 + 1.5)}" class="orn-dot"/>`
    + '</svg>';
}

/* 年表の棒。一行に一本。幅は件数に比例させ、いちばん多い日を BAR.width にする。 */
const BAR = { width: 120, height: 8 };

function barSvg(count, max) {
  const w = max > 0 ? r2(BAR.width * count / max) : 0;
  return `<svg class="tl-bar" viewBox="0 0 ${BAR.width} ${BAR.height}" width="${BAR.width}" height="${BAR.height}" preserveAspectRatio="none" aria-hidden="true" focusable="false">`
    + `<rect width="${BAR.width}" height="${BAR.height}" class="tl-track"/>`
    + `<rect width="${w}" height="${BAR.height}" class="tl-fill"/>`
    + '</svg>';
}

/* 色。明暗それぞれの組。ロゴの二色は両方で同じ。
 * 検査（cpsbvbng26-dotcom の check_contrast.js）は、生成した頁からこの値を読んで比を測る。 */
/* 余白の段（--sp-）と角の丸みの段（--radius-）、高さの段（--shadow-）は、2026-11-23 からテンプレートが持つ。
 * 予想のサイトにも同じ段を当てるためである。ここではロゴの二色だけを足す。 */
const TOKENS = {
  seal: { '--seal-ink': LOGO.ink, '--seal-gold': LOGO.gold },
};

function tokenBlock() {
  const all = Object.assign({}, TOKENS.seal);
  return Object.entries(all).map(([k, v]) => `  ${k}: ${v};`).join('\n');
}

/* 意匠の CSS。テンプレートの CSS のあとに足す。字の大きさ・幅・色は、テンプレートと同じ決まりに従う
 * （大きさは --fs-、幅は --measure と --page、色は変数だけ）。check_build.js がここも数える。 */
function css() {
  return [
    '/* ---------- 意匠（design.js、2026-11-14） ---------- */',
    ':root {',
    tokenBlock(),
    '}',
    /* 帯。頁の上の欄の上端に一本。墨の地に金の小さな枠と菱形の点を、フィボナッチ語の拍子で並べる。 */
    'header { border-bottom: 1px solid var(--line); }',
    '.band { display: block; }',
    '.band-ink { fill: var(--seal-ink); }',
    '.band-gold-stroke { stroke: var(--seal-gold); }',
    '.band-gold-fill { fill: var(--seal-gold); }',
    /* 最初の画面。名前の下に長い飾りを置き、ローマ字の字間を詰める。 */
    '.hero .orn-long { display: block; margin: 0 0 var(--sp-5); }',
    '.hero { position: relative; }',
    '.seal { display: none; }',
    '.seal-frame { fill: none; stroke: var(--line); }',
    '.seal-fill { fill: var(--line); }',
    '@media (min-width: 62rem) {',
    '  .hero .seal { display: block; position: absolute; top: 4.5rem; right: 1.5rem; width: 7rem; height: 7rem; filter: drop-shadow(1px 1px 0 var(--card)); }',
    /* 銘の台座。銘の後ろに、線の色の細かな格子を円くぼかして敷く。字の行は銘の幅だけ右を空けるので、格子は字の後ろに入らない。 */
    '  .hero { isolation: isolate; }',
    "  .hero::after { content: ''; position: absolute; z-index: -1; top: 3rem; right: 0; width: 10rem; height: 10rem; pointer-events: none;"
      + ' background-image: linear-gradient(var(--line-soft) 1px, transparent 1px), linear-gradient(90deg, var(--line-soft) 1px, transparent 1px);'
      + ' background-size: .75rem .75rem; -webkit-mask-image: radial-gradient(closest-side, var(--text), transparent); mask-image: radial-gradient(closest-side, var(--text), transparent); }',
    /* 銘と名前を重ねない。長い題（論文の頁）は、銘の手前で折り返す。 */
    '  .hero > .eyebrow, .hero > h1, .hero > .romaji { padding-right: 9rem; }',
    '}',
    '.hero .romaji { margin-bottom: var(--sp-4); }',
    '.orn-frame { fill: none; stroke: var(--accent); }',
    '.orn-bar, .orn-dot { fill: var(--accent); }',
    /* 節の見出し。テンプレートの短い棒（::after）を、枠のある飾りに替える。 */
    '.sec-head h2::after, .profile-section .profile-label::after { content: none; }',
    '.sec-head .orn-short, .profile-section .orn-short { display: block; margin-top: var(--sp-3); }',
    '.sec-head h2::before, .profile-section .profile-label::before { color: var(--accent); }',
    /* 入口。上端に指し色の細い線を引き、札に見せる。 */
    '.entries a { border-top: 2px solid var(--accent); border-radius: 0 0 var(--radius-md) var(--radius-md); }',
    /* カード。修了証・制作物・論文ノートの札。上端の線で揃える。 */
    '.cert { border-top: 2px solid var(--accent); border-radius: 0 0 var(--radius-md) var(--radius-md); }',
    '.cert .code { display: inline-block; align-self: flex-start; padding: 0 var(--sp-2); border: 1px solid var(--line); border-radius: var(--radius-sm); }',
    '.cert .doi { padding-top: var(--sp-2); border-top: 1px dashed var(--line); }',
    /* 論文の表を、一篇ずつの札に組み直す。中身と並びは表のまま（題・年・DOI・状態）。
     * 表の見出しは、各欄の前の札（data-label）として出す。狭い画面の組み方を、広い画面にも使う。 */
    '.works-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }',
    '.works-table, .works-table tbody { display: block; width: 100%; }',
    '.works-table tbody { display: grid; gap: var(--sp-4); }',
    '.works-table tr { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--sp-2) var(--sp-4);'
      + ' padding: var(--sp-4) var(--sp-5); background: linear-gradient(180deg, var(--card), var(--card-lo)); border: 1px solid var(--line);'
      + ' border-left: 3px solid var(--accent); border-radius: 0 var(--radius-md) var(--radius-md) 0; box-shadow: var(--shadow-face); }',
    '.works-table td { display: block; padding: 0; border: 0; }',
    '.works-table .t-title { flex: 1 1 100%; width: 100%; }',
    '.works-table td[data-label] { font-size: var(--fs-xs); }',
    '.works-table td[data-label]::before { content: attr(data-label); display: inline-block; margin-right: var(--sp-2);'
      + ' font-family: var(--font-sans); font-size: var(--fs-xs); letter-spacing: .06em; color: var(--faint); }',
    '.works-table .t-state { padding: 0 var(--sp-2); border: 1px solid var(--accent); border-radius: var(--radius-pill); color: var(--text); }',
    '.works-table .t-state::before { content: none; }',
    /* 年表。記録した日ごとの件数。日・棒・件数を一行に並べる。棒は飾りで、件数は字で出る。 */
    '.timeline { margin: var(--sp-6) 0 0; max-width: var(--measure); }',
    '.timeline-head { margin: 0 0 var(--sp-3); font-size: var(--fs-sm); color: var(--muted); }',
    '.timeline ol { list-style: none; margin: 0; padding: 0 0 0 var(--sp-4); border-left: 1px solid var(--line); }',
    '.timeline li { position: relative; display: grid; grid-template-columns: 6.5rem minmax(0, 1fr) 3.5rem; gap: var(--sp-3); align-items: center;'
      + ' padding: var(--sp-1) 0; font-size: var(--fs-sm); line-height: 1.6; }',
    '.timeline li::before { content: ""; position: absolute; left: calc(-1 * var(--sp-4) - .25rem); top: 50%; width: .5rem; height: .5rem;'
      + ' margin-top: -.25rem; background: var(--bg); border: 1px solid var(--accent); transform: rotate(45deg); }',
    '.timeline time { font-family: var(--font-mono); font-size: var(--fs-xs); color: var(--muted); }',
    '.timeline .tl-bar { display: block; width: 100%; height: .5rem; }',
    '.timeline .tl-track { fill: var(--line-soft); }',
    '.timeline .tl-fill { fill: var(--accent); }',
    '.timeline .tl-count { text-align: right; color: var(--text); }',
    '.timeline-total { margin: var(--sp-3) 0 0; padding-left: var(--sp-4); font-size: var(--fs-sm); color: var(--text); border-left: 2px solid var(--accent); }',
    /* ---------- 2026-12-01 の足し（組版・窓・仕切り・狭い画面のナビ） ---------- */
    /* 組版。日本語の行は、句読点と小書きの仮名を行頭に置かない（strict）。見出しと最初の一文は、
     * 対応するブラウザで文節で折り返す（auto-phrase）。対応しないブラウザでは、前と同じ折り返しになる。 */
    ':lang(ja) p, :lang(ja) li, :lang(ja) dd, :lang(ja) figcaption { line-break: strict; }',
    ':lang(ja) h1, :lang(ja) h2, :lang(ja) h3, :lang(ja) .hero-what, :lang(ja) .entries span { word-break: auto-phrase; }',
    'p, li, dd { hanging-punctuation: allow-end; }',
    '.hero h1 { font-feature-settings: "palt" 1; }',
    /* 名前の頁（トップ）。題の札（eyebrow）を持たない最初の画面だけ、広い画面で名前を大きくし、字の間を開ける。 */
    '.hero:not(:has(> .eyebrow)) h1 { letter-spacing: .1em; }',
    '@media (min-width: 62rem) { .hero:not(:has(> .eyebrow)) { --fs-name: 3rem; } }',
    '.sec-head h2, .profile-section .profile-label { font-family: var(--font-serif); font-feature-settings: "palt" 1; letter-spacing: .06em; }',
    '.hero-what { font-family: var(--font-serif); font-feature-settings: "palt" 1; letter-spacing: .02em; }',
    /* 窓。広い画面（80rem 以上）だけに出す。図の右の端は頁の余白に出し、いちばん大きな正方形に銘を座らせる。
     * 図の幅 --gw と高さ --gh の比は φ で、design.js の数から出す。
     * 幅は、画面の幅の問い合わせ（@media）ではなく、main を器にした問い合わせ（@container）で見る。
     * @media の rem は、根の字を大きくしても変わらない。文字だけを 200% にした 1280px の画面で、図が頁の外へ
     * はみ出していた（check_keyboard.js が 272px と数えた）。@container の rem は根の字の大きさに従う。 */
    'main { container: page / inline-size; }',
    '.golden { display: none; }',
    '.golden-edge { fill: none; stroke: var(--line); stroke-width: .6; }',
    '.golden-sq { fill: var(--accent); fill-opacity: 0; stroke: var(--accent); stroke-width: .45; stroke-opacity: .7; }',
    ...GOLDEN_SHADES.map((a, k) => '.golden-' + k + ' { fill-opacity: ' + a + '; }'),
    '.golden-pole { fill: var(--accent); }',
    '@container page (min-width: 80rem) {',
    '  .hero { --gw: 16rem; --gh: 9.8885rem; }',
    '  .hero .golden { display: block; position: absolute; z-index: -1; top: 3rem; right: -8.5rem; width: var(--gw); height: var(--gh); }',
    '  .hero::after { content: none; }',
    /* 銘は、いちばん大きな正方形（一辺 --gh）の真ん中に座る。正方形の右の端は、図の右の端から --gw − --gh だけ内側にある。 */
    '  .hero .seal { top: calc(3rem + (var(--gh) - 7rem) / 2); right: calc(-8.5rem + var(--gw) - var(--gh) + (var(--gh) - 7rem) / 2); filter: none; }',
    '}',
    /* 図は、小さい正方形ほど遅れて現れる。動きを減らす設定では動かさない（現れたままの絵になる）。 */
    '@media (prefers-reduced-motion: no-preference) {',
    '  .golden-sq, .golden-pole { animation: golden-in .9s ease-out both; }',
    '  .golden-0 { animation-delay: 0ms; }',
    '  .golden-1 { animation-delay: 120ms; }',
    '  .golden-2 { animation-delay: 240ms; }',
    '  .golden-3 { animation-delay: 360ms; }',
    '  .golden-4 { animation-delay: 480ms; }',
    '  .golden-5 { animation-delay: 600ms; }',
    '  .golden-6 { animation-delay: 720ms; }',
    '  .golden-7 { animation-delay: 840ms; }',
    '  .golden-8 { animation-delay: 960ms; }',
    '  .golden-9 { animation-delay: 1080ms; }',
    '  .golden-pole { animation-delay: 1300ms; }',
    '  @keyframes golden-in { from { opacity: 0; } to { opacity: 1; } }',
    '}',
    /* 仕切り。細い線の、左から 1/φ の点に、指し色の短い区切りを置く。黄金分割の点である。 */
    '.rule { height: 5px; background: linear-gradient(90deg, var(--line) 0 calc(61.8034% - 1.25rem), transparent calc(61.8034% - 1.25rem) calc(61.8034% - .5rem),'
      + ' var(--accent) calc(61.8034% - .5rem) calc(61.8034% + .5rem), transparent calc(61.8034% + .5rem) calc(61.8034% + 1.25rem), var(--line) calc(61.8034% + 1.25rem))'
      + ' 0 50% / 100% 1px no-repeat, linear-gradient(var(--accent), var(--accent)) calc(61.8034% - 2.5px) 50% / 5px 5px no-repeat; }',
    /* 狭い画面のナビ。項目を一行に並べ、横に送る。頁は横に送らず、ナビの中だけが送れる。
     * 明暗の切り替えは、行の右の端に留める。焦点が入った項目は、ブラウザが見える位置まで送る。 */
    '@media (max-width: 30rem) {',
    '  .head-row { flex-wrap: nowrap; align-items: center; gap: var(--sp-3); }',
    '  .nav { width: auto; flex: 1 1 0; flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none;'
      + ' padding: var(--sp-1) 0 var(--sp-1) var(--sp-3);'
      + ' -webkit-mask-image: linear-gradient(90deg, transparent, var(--text) var(--sp-3), var(--text) calc(100% - 3.5rem), transparent calc(100% - 2.25rem), var(--text) calc(100% - 2rem));'
      + ' mask-image: linear-gradient(90deg, transparent, var(--text) var(--sp-3), var(--text) calc(100% - 3.5rem), transparent calc(100% - 2.25rem), var(--text) calc(100% - 2rem)); }',
    '  .nav::-webkit-scrollbar { display: none; }',
    '  .nav .theme-toggle { position: sticky; right: 0; background: var(--bg); }',
    '}',
    /* 頁の下の欄。帯を細くもう一度置く代わりに、上端を金の線にする。 */
    'footer { border-top: 2px solid var(--seal-gold); }',
    '@media (max-width: 40rem) {',
    '  .works-table tr { padding: var(--sp-3) var(--sp-4); }',
    '  .works-table td { width: auto; }',
    '  .works-table .t-title { width: 100%; }',
    '  .works-table td[data-label]::before { min-width: 0; }',
    '  .timeline li { grid-template-columns: 5.5rem minmax(0, 1fr) 3rem; gap: var(--sp-2); }',
    '}',
    /* 紙。帯は刷らない。飾りと罫は、テンプレートの印刷の色（指し色が黒）で刷る。札は地を塗らず、途中で切らない。 */
    '@media print {',
    '  :root, :root[data-theme="dark"] { --seal-ink: #000; --seal-gold: #000; }',
    '  .band, .golden { display: none; }',
    '  .works-table tr, .timeline li { break-inside: avoid; }',
    '  .works-table tr { background: none; }',
    '  footer { border-top-width: 1px; }',
    '}',
  ].join('\n') + '\n';
}

/* 作者のサイトの頁か。重ねる設定のあとの siteUrl で決める。 */
function applies(profile) {
  return typeof (profile && profile.siteUrl) === 'string' && profile.siteUrl.indexOf(SITE) === 0;
}

module.exports = { SITE, LOGO, CREST, CREST_COLORS, crestSvg, BAND, ORN, BAR, GOLDEN, PHI, TOKENS, FRAME_RATIO, fibWord, bandCells, goldenSquares, logoSvg, sealSvg, bandSvg, goldenSvg, ornamentSvg, barSvg, css, applies };
