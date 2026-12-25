# researcher-profile

種類：ソフトウェア　状態：改訂中

[![検査](https://github.com/cpsbvbng26-dotcom/researcher-profile/actions/workflows/verify.yml/badge.svg)](https://github.com/cpsbvbng26-dotcom/researcher-profile/actions/workflows/verify.yml)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.22335692.svg)](https://doi.org/10.5281/zenodo.22335692)

設定ファイルを 1 つ書けば、研究者プロフィールの静的サイトが出ます。

研究者の登録先は researchmap、ORCID、HAL、Google Scholar と分散します。それらを
まとめて見せる場所は、自分で用意するしかありません。その 1 枚を最小の手間で作るための
道具です。

- **依存パッケージなし** — Node.js だけで動きます。`npm install` は不要です
- **外部リクエストゼロ** — 生成されるページは CDN もフォントも読み込みません
- **論文の一覧** — DOI 付きのプレプリントや論文を、修了証と同じ形のカードで並べられます
- **ライト / ダーク対応** — 端末の設定に従い、切り替えた選択は記憶されます
- **印刷にも対応** — そのまま PDF にして履歴書に添えられます

## 使い方

```bash
git clone https://github.com/cpsbvbng26-dotcom/researcher-profile.git
cd researcher-profile

# profile.json を自分の内容に書き換えて
node build.js

# dist/index.html ができます
```

生成物は `dist/` に出力されます（`index.html` / `favicon.svg` / `.nojekyll`）。

## 公開する

同梱の GitHub Actions が `main` への push で自動的にビルドし、GitHub Pages へ配信します。
リポジトリの **Settings → Pages → Source** を **GitHub Actions** にします。

## 設定

`profile.json` の項目です。すべて任意で、書かなかった節はページに出力されません。

| 項目 | 内容 |
| --- | --- |
| `name` | 氏名（必須） |
| `nameLatin` | ラテン表記。氏名の下に小さく表示される |
| `initials` | ヘッダーとファビコンに使う 1〜3 文字 |
| `lang` | ページの言語。既定は `ja` |
| `title` / `description` | ページタイトルと説明文 |
| `tagline` | 氏名の下に置く紹介文 |
| `siteUrl` | 公開先の URL。canonical と og:url に使われる |
| `ogImage` | SNS 共有用画像の URL |
| `twitterCard` | 共有したときのカードの型。既定は `summary_large_image`。正方形のロゴを小さく出すなら `summary` |
| `accent` / `accentDark` | 指し色。ライト用とダーク用 |
| `footer` | フッターに出す文字列 |
| `identifiers` | ORCID などの識別子。`{ label, value, url }` の配列 |
| `credentials` | 修了証。`{ name, items: [{ code, title, issuer, url, verify }] }` の配列 |
| `areas` | 領域。`{ name, detail }` の配列 |
| `links` | リンク。`{ name, items: [{ name, note, url }] }` の配列 |
| `labels` | 見出しなどの文言。下記の既定値を個別に上書きできる |
| `sections` | 節をどの順に出すか。書かなかった節は出ない。既定は `["credentials","areas","papers","links"]` |
| `claim` | 主張。`statement` と **`refute`（どうすれば覆るか）** と `rows`。`refute` が無いと生成が止まる |
| `verification` | 検証。`{ note, items: [{ name, detail }] }`。`items` の代わりに `groups: [{ id, name, items }]` と書けば、作品の種類などの群ごとに見出しを置いて並べる |
| `withdrawn` | 撤回。`{ note, items, recordUrl, recordLabel }`。消さずに残すための節である |
| `contact` | 連絡。**`criticism`（批判・誤りの指摘の宛先）が必須**で、他の連絡先より前に出る |
| `works` | 制作物。論文と同じカードの形である |
| `blocks` | 自由記述の節。`{ id, title, html, anchors }` |
| `jsonld` | 構造化データ。そのまま出力に入り、CSP のハッシュも付く |
| `alternates` | 言語ごとの版への `hreflang` |
| `headExtra` | `<head>` にそのまま入れる行 |
| `extraNav` | 手で書いたページへの導線。`{ name, url }` |
| `taglineHtml` | `tagline` の HTML 版 |
| `scripts` | 頁に入れるスクリプトのファイル名の配列。このリポジトリの直下に置いたファイルだけを読み、中身を頁に入れて CSP のハッシュで許す。外へは取りに行かない |
| `asOf` | いつ時点の頁かを示す日付（`YYYY-MM-DD`）。頁の言語に合わせて書き直して出す |
| `profile.aims` | 目標。文字列の配列なら一行ずつ並ぶ。`{ text, when, status }` の配列なら、達成とする時と状態の欄を持つ表になる。表の見出しは `profile.aimsStatusLabel`（三つ） |
| `footerSet` | 頁の下の欄に足す組の名（`footer.json` の `ja`・`en`・`de`・`fr`・`it`）。連絡と免責への道と、中身が変わった日を出す。書かなければ何も足さない |
| `updatedFrom` | 中身が変わった日を取る源のファイル。既定は設定ファイルそのものと `coursesFile` |
| `printCard` | 印刷して一枚に収める体裁（A4、余白 12mm）を足す |
| `lead` / `leadHtml` | 最初の画面に置く一文。その頁が何かを言う文にする。書いた頁では、`tagline` は自己紹介の節の終わりへ移る |
| `entries` | 最初の画面の入口。`{ name, url, note }` の配列で、三つまで。四つ以上書くと生成が止まる |
| `sections` の `profile` | 自己紹介（`profile`）と識別子を、最初の画面から外して一つの節にする。見出しは `profile.label` |
| `sections` の `diagram` と `figure` | 図を一枚置く節。いまは `figure.kind` が `golden-window` のものだけで、`golden-window.js` の計算を生成のときに回して SVG にする |
| `papersLayout` | `table` と書くと、論文を題・年・DOI・状態の表で並べる。各行に `year`（DataCite の発行年）と `catalogId`（`catalog.json` の行）が要り、状態は目録から取る |
| `ogCard` | 共有カードの画像の置き場の URL。正の URL の道筋から画像の名を作り、`og:image` にする。画像はサイトの側で描く |
| `filter` | 頁の中のリンクだけで節を絞り込む。`{ label, all, items: [{ id, name }] }`。絞る節は `blocks` に `filterable: true` を書く |

### 二つの必須

`claim` に `refute` が無いと、`contact` に `criticism` が無いと、生成が止まります。

反証の手順を書けない主張は、主張ではなく宣伝です。批判の宛先を先に書かない連絡先は、
連絡先ではなく飾りです。どちらも、後から足せる注意書きではなく、書かなければ出ない形にしました。

### `labels` の既定値

```json
{
  "eyebrow": "Profile",
  "credentials": "修了証・資格",
  "credentialsNote": "各カードから発行機関の検証ページを開けます。",
  "areas": "領域",
  "links": "リンク",
  "verify": "確認",
  "skip": "本文へスキップ",
  "themeToggle": "テーマを切り替える"
}
```

日本語以外で使う場合は、`lang` と `labels` を差し替えます。

### 設定の例

```json
{
  "name": "山田花子",
  "nameLatin": "HANAKO YAMADA",
  "initials": "HY",
  "identifiers": [
    { "label": "ORCID", "value": "0000-0000-0000-0000", "url": "https://orcid.org/0000-0000-0000-0000" }
  ],
  "credentials": [
    {
      "name": "Example issuer",
      "items": [
        { "code": "EX101", "title": "Example course", "issuer": "Example University", "url": "https://..." }
      ]
    }
  ],
  "links": [
    { "name": "研究者プロフィール", "items": [{ "name": "ORCID", "url": "https://orcid.org/..." }] }
  ]
}
```

`profile.json` には作者自身の設定が入っています。動作を確かめてから書き換えます。

## 別の設定ファイルを使う

```bash
PROFILE_CONFIG=./others/hanako.json PROFILE_OUT=./dist-hanako node build.js
```

## 雛形として使う

この道具は、ほかの人が自分のサイトを作る雛形として使えます。作者の設定（`profile.json` や `site.json`）を写す必要はありません。
最小の見本は [`examples/minimal.json`](examples/minimal.json) にあります。主張と覆し方、批判の宛先まで入った、そのまま生成できる設定です。

手順は次の五つです。

1. このリポジトリを複製します。GitHub の Fork でも、`git clone` でも同じです。
2. `examples/minimal.json` を写し、名前・識別子・論文・リンクを自分のものに書き換えます。項目は上の「設定」の表にあります。書かなかった節は出ません。
3. `PROFILE_CONFIG=./自分の設定.json PROFILE_OUT=./dist node build.js` で生成します。
4. `node verification/check_build.js` で、設定の形と生成物を確かめます。外へ取りに行く要素が混ざれば、ここで落ちます。
5. `dist/` を GitHub Pages などに置きます。同梱の GitHub Actions は `main` への push で `profile.json` から生成して配信します。自分の設定を `profile.json` に置けば、そのまま使えます。

決まりは二つだけです。主張を書くなら覆し方（`refute`）を、連絡を書くなら批判の宛先（`criticism`）を書きます。どちらも、無ければ生成が止まります。
ライセンスは MIT です。写した先にも、`LICENSE` の権利表示を残します。

```bash
git clone https://github.com/cpsbvbng26-dotcom/researcher-profile.git
cd researcher-profile
cp examples/minimal.json mine.json      # 書き換える
PROFILE_CONFIG=./mine.json PROFILE_OUT=./dist node build.js
node verification/check_build.js
```

## 作者のサイトの決まった手順

### 学期ごとに科目を足す

単位を修得した科目は、`courses.json` に一行ずつ足します。
手順は次の四つです。

1. `courses.json` の該当する学校の `items` に一行足します（科目名・区分・単位・評価）
2. `PROFILE_CONFIG=./site.json PROFILE_OUT=<cpsbvbng26-dotcom> node build.js` で日本語の頁を作り直します（英語・独仏伊も同じ形で）
3. `cpsbvbng26-dotcom` で `node verification/update_readme_courses.js` を回し、README の学歴の欄を作り直します
4. `cpsbvbng26-dotcom` で `node verification/update_csp.js` と `node verification/update_sitemap.js` を回します

README と頁の科目の数は、`cpsbvbng26-dotcom` の検査が突き合わせます。

### 五つの言語を同じ日に直す

トップの頁の設定は、`site.json`・`site.en.json`・`site.de.json`・`site.fr.json`・`site.it.json` の五つです。
一つを直したら、同じ日に残りの四つも直します。
最後に変えた日が一つでも違えば、`verification/check_build.js` が落ちます。
一つの PR の中で、日付をまたいでコミットすることがあります。
そのときは、ずれが一日で、五つを最後に変えたコミットがすべて同じ PR に入っていれば通ります。
別の PR で直したなら、一日のずれでも落ちます。

### 頁の下の欄と、中身が変わった日

頁の下の欄に出す連絡と免責への道は、`footer.json` 一つが持ちます。
連絡は GitHub の issue だけで、個人の連絡先は置きません。
「最終更新」の日は、生成した日ではありません。
頁の源（設定と科目の表）を git が最後に変えた日です。

### 印刷向けの一頁

`card.json` から、名刺の代わりに印刷する一頁（`card.html`）を作ります。
ファイルを配るのではなく、頁をそのまま印刷する体裁です。

### 見た目の決まり

2026-11-12 に決めました。テンプレート（`templates/page.html`）の `<style>` を、`verification/check_build.js` が数えて止めます。

- 字の大きさは `--fs-` の 6 段だけです。12・14・16・20・24 px と、名前の 36 px です。宣言はどれも変数を通します。
- 書体は端末にあるものだけを使います。外から読み込みません。CSP は `default-src 'none'` のままです。
- 頁の幅は `--page`（48rem）、一行の長さは `--measure`（40rem）の二つだけです。40rem は、16 px の字でおよそ 40 字です。例外は目録の表で、列が多いので広げます。
- 指し色は一つです。`--accent` と、それを薄めた二つ（`--accent-soft`・`--accent-wash`）だけを使います。色の値は変数の定義にしか書きません。
- 余白は `--sp-` の 7 段、角の丸みは `--radius-` の 3 段で決めます。2026-11-23 に、意匠の側からテンプレートへ移しました。
- 印刷では頁の上の欄を外し、表の行と塊を途中で切らず、外への URL を後ろに書き出します。
- 顔写真は置きません。頁の上の欄にはロゴだけを置きます。設定に `photo` を書いても、作者のサイトでは検査が落とします。
- 日本語の頁の最初の一文は、その頁が何かを言う文にします。

### 奥行き

2026-11-23 に利用者が「全てのサイトを可能な限り洗練させつつ立体的にして」と求め、Claude が次のように決めました。
テンプレートに置くので、作者のサイトにも予想のサイトにも当たります。
`verification/check_build.js` の 3i が数えて止め、壊して落ちることも確かめます。

- 高さは四段です。地（`--bg`）、面（`--shadow-face`）、浮いた面（`--shadow-float`）、最前面（`--shadow-front`）です。面より下がる所（図の窓）には、くぼみ（`--shadow-well`）を使います。
- 影は段の変数でしか付けません。規則の中に影を直に書きません。
- 光は左上の一方向から当てます。外へ落とす影は右下へ落ちます。地の左上は、明るい側では白く、暗い側では指し色でごく薄く明るくします（`--glow`）。
- 面は、上の縁に 1px の明かりを置き、上から下へ `--card` から `--card-lo` へわずかに暗くします。暗い側では影を弱め、面と地の明るさの差と縁の明かりで高さを出します。
- 触れる部品（入口・札・リンクの札）は、指したときと焦点が入ったときだけ 2px 浮きます。動きを減らす設定では浮かず、影の差だけが残ります。
- 紙では、影と濃淡を外します。
- 新しい色（`--card-lo` と `--glow`）は、cpsbvbng26-dotcom の `check_contrast.js` が、本文の四色との比を測ります。

### 図解

2026-12-01 に利用者が「図解や立体感も重視して」と求め、Claude が図を四つ足しました。
図はどれも `diagrams.js` がデータから描く SVG です。外の画像も書体も使いません。

- 目録の地図です。作品を種類ごとの列に並べ、状態を丸の塗りで分けます。続きの作品は、続けた先と線で結びます。
- 始めた時期の帯です。最初のコミットの日付に点を打ち、学部二年次の始まりに破線を引きます。
- 黄金比の窓の結果の地図です。δ の区間ごとに、どの命題が何を言ったかを置きます。
- 窓の中の次元の曲線です。点は golden-window-resolution の Figshare の表の写し（`data/gw-dimension.json`）から取り、根を解き直して描きます。

一つの点だけは描きません。δ = 0.6666 の行は、表に集合の一部しか載っていないためです。図の下の説明にも、そう書いてあります。
図には題（`<title>` と `aria-label`）と、図の下の説明を付けます。説明は `aria-describedby` で図と結びます。横に送る枠は、キーボードで届きます。
色は頁の変数だけです。紙では影を外し、縁を線の色にします。

### 意匠

2026-11-14 に利用者が求め、Claude が決めました。作者のサイトの頁（設定の `siteUrl` が `https://cpsbvbng26-dotcom.vercel.app/` で始まる頁）にだけ当てます。
数と CSS は `design.js` の一箇所にあり、`build.js` がそこから描いて頁に入れます。
予想のサイトは重ねる設定で `siteUrl` が変わるので、意匠は当たりません。

- 頁の上の欄の上端に、墨の帯を一本置きます。ロゴの枠を小さくして一列に並べたものです。
- 最初の画面の右肩に、ロゴの枠と字の形を線の色で薄く置きます。広い画面だけに出します。
- 名前の下と節の見出しの下に、枠を一つと棒を一本置きます。枠の太さと内寸の比は、ロゴの枠と同じです。
- 論文の表は、一篇ずつの札に組み直します。中身と並び（題・年・DOI・状態）は表のままです。
- 訂正の登録簿の年表は、記録した日ごとの件数を、日・棒・件数の行で出します。数は `register-timeline.json` から取り、合計は行から数えます。
- 色はロゴの二色（墨 `#16161a`・金 `#b08d57`）を足すだけです。ロゴと同じく、明暗どちらでも同じ値です。
- 形は長方形と多角形だけで描きます。字のファイル、写真、ほかの人の図案は使いません。どの学校や機関の標章と色にも似せません。
- 飾りは読み上げません。飾りが無くても、CSS が無くても、本文はそのまま読めます。

2026-12-07 に、利用者の求めで、ロゴ（`favicon.svg`）を竜と剣の紋章に替えました。
紅の盾の中で、後ろ脚で立つ竜が、前脚で剣を握る図です。
形は道（path）と長方形で描き、紅と金と鋼の色は紋章の中だけで使います。
上の箇条にある「ロゴ」は、2026-12-06 までのロゴ（T と N を組んだ図形）のことです。
頁の帯・銘・飾りは、そのロゴの枠と字の形の数のまま残します。

2026-12-01 に、利用者が「サイトのデザインをさらに超一流芸術レベルまで底上げして」と求め、著作権の侵害を避けることも求めました。Claude が次のように決めました。

- 帯の印は、フィボナッチ語の拍子で並べます。長い拍には枠を、短い拍には菱形の点を置きます。
- 長い拍と短い拍の長さの比は φ です。型の一周りは 34 拍で、長い拍が 21、短い拍が 13 です。
- フィボナッチ語は、黄金比を底とする β 展開の桁の列と同じく、短い拍が続きません。数は `design.js` が式から出し、手で並べません。
- 最初の画面の右に、黄金比の長方形を正方形で切り分けた図（窓）を置きます。広い画面（80rem 以上）だけに出します。幅は main を器にした問い合わせ（@container）で見るので、文字だけを大きくした画面では出ません。
- 正方形の辺は一つごとに 1/φ 倍です。小さな正方形ほど濃く塗り、切り分けが寄っていく一点に菱形の点を置きます。
- 銘は、いちばん大きな正方形の真ん中に座ります。円弧は引きません。形は長方形と多角形だけです。
- 図は、動きを減らさない設定のときだけ、大きな正方形から順に現れます。動きを減らす設定では、現れたままの絵です。
- 名前の頁では、広い画面で名前を大きくし、字の間を開けます。節の見出しと最初の一文は明朝で組みます。
- 日本語の行は、句読点を行頭に置きません。対応するブラウザでは、見出しと最初の一文を文節で折り返します。
- 仕切りの線は、左から 1/φ の点（黄金分割の点）に、指し色の短い区切りを置きます。
- 狭い画面では、ナビを一行に並べて横に送ります。頁は横に送りません。明暗の切り替えは行の右の端に留めます。
- 字のファイルは置きません。書体は端末にあるものだけです。外から何も読みません。
- 図案はどれも、この頁のために式とコードで描いたものです。ほかの人の画像・図案・アイコン・字形は使いません。生成された画像も使いません。特定のサイトや作品の見た目にも似せません。
- `verification/check_build.js` の 3k が数えて止め、壊して落ちることも確かめます。帯の拍子は、置き換えとは別のやり方（⌊nφ⌋ の差）で数え直して突き合わせます。

`register-timeline.json` は生成物です。self-correction の登録簿に行が増えたら、`node build_timeline.js` で作り直します。
作者のサイトの横断の検査が、登録簿の `data/register.csv` と一字一句で突き合わせます。

### 予想のサイトの意匠

2026-11-23 に利用者が「ゴールデンウィンドウもオシャレかつ立体的に同じように」と求め、Claude が次のように決めました。
予想のサイト（設定の `siteUrl` が `https://golden-window-conjecture.vercel.app/` で始まる頁）にだけ当てます。
数と CSS は `golden-window-design.js` の一箇所にあり、`build.js` がそこから描いて頁に入れます。
作者のサイトの頁には当たらず、その生成物は前と一字一句同じです。
`verification/check_build.js` の 3j が数えて止め、壊して落ちることも確かめます。

題材は、このサイトの主題から取りました。
区間を三つに分けて両端の二つを残す操作を繰り返すと、残る区間は段ごとに細かく割れていきます。
予想のサイトのロゴは、この作り方で帯を重ねた図です。
意匠は、この操作と黄金比の長方形の二つだけから描きます。

- 頁の上の欄の上端に、墨の帯を一本置きます。帯の中に、金で、残す操作を当てた区間を何段か積みます。
- 残す長さの比は 1/φ²（2 − φ）です。式から計算し、数を手で並べません。ロゴは同じ比を 0.38 に丸めています。
- 帯と飾りは、予想の集合 T_δ の図ではありません。T_δ の図は、これまでどおり `golden-window.js` が描きます。
- 最初の画面の右肩に、黄金比の長方形を正方形で切り分け、四分の一の円弧でつないだ渦を置きます。後ろに細かな格子を円くぼかして敷きます。広い画面だけに出し、字の行は渦の幅だけ右を空けます（2026-12-01 から、墨の地の版にしました。下に書きます）。
- 題の下と節の見出しの下に、同じ操作の区間を指し色で積んだ飾りを置きます。
- 予想の状態の段は、浮いた面（`--shadow-float`）の札にします。δ の範囲ごとの行は、面（`--shadow-face`）の札にして積みます。
- 図の札は、上端に指し色の線を引きます。δ を動かす欄の色も指し色にします。
- 頁の下の欄の上端は、金の線にします。
- 色はロゴの二色（墨 `#161a23`・金 `#c9a13b`）を足すだけです。明暗どちらでも同じ値です。trinity-operator の `check_site.py` が、ロゴの塗りと突き合わせ、金と墨の比を測ります。
- 形は長方形と道（直線と円弧）だけで描きます。字のファイル、写真、ほかの人の図案は使いません。
- 飾りは読み上げません。紙では、帯と渦を刷らず、影と濃淡も外します。
- 文面（予想の状態・命題・注）は変えていません。

2026-12-01 に、利用者が「サイトのデザインをさらに超一流芸術レベルまで底上げして」「もちろん著作権侵害なしで」と求め、Claude が次のように決めました。

- 右肩の渦を、墨の地に置いた一枚の版にします。地の内側に金の細い枠を引き、正方形の切り分けと円弧を金で描きます。
- 渦の目（正方形を切り取る操作を限りなく続けたときに円弧の端が寄る一点）に、金の小さな円を置きます。位置は式 (W/(φ²+1), Wφ³/(φ²+1)) から出します。trinity-operator の `check_site.py` が、操作を 40 回まわした端と突き合わせます。
- 動きを許す設定のときだけ、円弧を描き始めから描き終わりまで一度だけ引き、そのあと目を灯します。動きを減らす設定では、初めから描き終わった形で出ます。
- 節の間の仕切りの線は、左端を δ = 0、右端を δ = 1 と読み、窓 1/φ < δ < 2/3 の区間だけを金にします。百分率は式から出し、小数第四位で丸めます。
- 節の番号は数字の幅をそろえ、選んだ字は指し色の薄めで塗ります。
- 権利について：どの形も、このサイトの数学（φ、黄金比の長方形、窓の両端）から、ここで書いたコードが計算して描きます。ほかの人の図案・写真・字のファイル・生成した画像は使いません。特定のサイトや作品や標章にも似せません。

日本語の文の中の英字と数字の前後には、半角の空白を一つ置きます。かな・漢字と英字・数字が隣り合うところが対象です。全角の括弧・句読点・記号の隣には置きません。
例外は、綴りの決まった固有名（ZEN大学、「30歳魔法使い」）と、`<code>` の中と URL です。
決まりと例外の表は `verification/spacing.js` にあり、`verification/check_text.js` が設定の値を一つずつ見ます。
「模型としてDeGroot」の抜けが見つかったことから決めました。

### 黄金比の窓の頁

黄金比の窓の頁（`golden-window.json`・`golden-window.en.json`）と、トップの五言語の頁が、予想の状態を書いています。
2026-11-18 に、予想の (a) と (b) を証明済みに移しました。trinity-operator のノートの命題 8 と命題 9 です。
2026-11-18 に利用者が求め、Claude が (a) と (b) の証明を書きました。
同じ日に、文献と照合しました。状態は「解決済み（(a) と (b) の式は既知の定理の特別な場合。δ についての連続・狭義の増加・両端の極限は、読んだ文献には見つからない）」です。
頁の名前は「黄金比の窓の予想」のままです。名前は、問題の名として残します。
Figshare に置いた版（`10.6084/m9.figshare.34419198`）は凍結しており、(a) と (b) を予想のまま載せています。
予想を解いた稿は、別の項目として Figshare にあります（`10.6084/m9.figshare.35050300`）。DOI は 2026-11-18 に利用者から受け取りました。頁はその DOI を、命題 8 と 9 の所在として挙げています。

## 全作品の目録

`catalog.json` から、作品を種類ごとに並べた目録の頁（日英）と、道具の一覧の頁（日英）と、同じ中身の JSON と BibTeX を作ります。
作者のサイトの `catalog.html`・`tools.html`・`catalog.json`・`catalog.bib` は、ここから出ています。

```bash
CATALOG_OUT=../cpsbvbng26-dotcom node build_catalog.js
```

ライセンスの列は手で書きません。置いてあるリポジトリの LICENSE の置き方（`licenceLayout`）から出します。
全体が MIT のリポジトリの中で、中の LICENSE か頁の末尾の表示で CC BY 4.0 にしたディレクトリは、`licenceLayout.exceptions` に書きます。列には「MIT（ただし … は CC BY 4.0）」と出ます。2026-11-12 の法令の点検で足しました（[docs/legal-audit-2026-11-12.md](docs/legal-audit-2026-11-12.md)）。
始めた時期の列も手で書きません。置いてあるリポジトリの最初のコミットの日付（`years.firstCommit`）から出します。
どちらの表も、作者のサイトの横断の検査が、各リポジトリの実物と突き合わせます。

## 仕組み

`build.js` が `profile.json` を読み、`templates/page.html` のプレースホルダを置き換えて
`dist/index.html` を書き出すだけです。生成されるのは CSS と JavaScript を内側に持つ
HTML 1 枚で、外部への通信は発生しません。

テンプレートを直接編集すれば、配色や構成も自由に変えられます。

## 引用

このソフトウェアは Zenodo にアーカイブされ、DOI が付与されています。

> 根本卓哉 (2026). *researcher-profile: 設定ファイル1つから研究者プロフィールの静的サイトを生成するツール* (v1.0.0). Zenodo. https://doi.org/10.5281/zenodo.22335692

```bibtex
@software{nemoto2026researcherprofile,
  author       = {Nemoto, Takuya},
  title        = {researcher-profile: 設定ファイル1つから研究者プロフィールの静的サイトを生成するツール},
  version      = {1.0.0},
  year         = {2026},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.22335692},
  url          = {https://doi.org/10.5281/zenodo.22335692}
}
```

### 保存

ソースコードは [Software Heritage](https://archive.softwareheritage.org/browse/snapshot/83f09cc80821f5cd02bbc89b069753c0c53c110a/releases/?origin_url=https://doi.org/10.5281/zenodo.22335691&snapshot=83f09cc80821f5cd02bbc89b069753c0c53c110a) にも保存されています。

```
swh:1:snp:83f09cc80821f5cd02bbc89b069753c0c53c110a
```

v1.0.0 のソースは、GitHub の側からも [Software Heritage](https://archive.softwareheritage.org/swh:1:dir:93fc4fb09f261ba48f97cd9f6e4ddcc4968dd652;origin=https://github.com/cpsbvbng26-dotcom/researcher-profile;anchor=swh:1:rev:65b3622a15370ce8965a11a721dbf20dcd06cd7e) に保存されています。
識別子は次のとおりです。

```
swh:1:dir:93fc4fb09f261ba48f97cd9f6e4ddcc4968dd652
```

これは v1.0.0 の git の木のハッシュと同じです（`git rev-parse "v1.0.0^{tree}"`）。
保存されたことは、2026-09-29 に errata-check の `.github/workflows/swh-save.yml` で確かめました。

DOI が「この版を指す約束」であるのに対し、SWHID は**中身のハッシュそのもの**です。
この識別子が指すスナップショットの内容は、保存先のサービスに依存せず検証できます。

## 検査

```
node build.js && node verification/check_build.js
```

依存パッケージはありません。push のたびに 138 項目を通します。
秘密情報と個人の連絡先も、`node verification/check_secrets.js` が push のたびに見ます。

この道具の要は「設定ファイル 1 つ」であることで、裏を返すと設定が壊れても、変な HTML が出るまで気づけません。
そこを落とします。

- `profile.json` の必須項目・入れ子の項目・色の書式（`#rrggbb`）・`siteUrl` が https であること・外部 URL に `http://` が混ざっていないこと
- テンプレートの `{{印}}` が生成物に残っていないこと。印を足して `build.js` を直し忘れると、ページに `{{FOO}}` がそのまま出ます。生成は成功したように見えます
- テンプレートの印を `build.js` がすべて扱っていること（生成する前に分かる）
- 修了証・学習領域・リンクの件数が設定と一致すること。**設定に足したのに出ない、を拾います**
- 設定にあるすべての URL が生成物にあること
- 自動で外部を取りに行く要素が無いこと。この道具の売りなので、機械で守ります
- 検証の節を群に分けても、名乗る数を拾う行（`<dt>`）の形が変わらないこと
- `scripts` に書いたファイルが頁に入り、CSP がそのハッシュで許していること。無いファイルや外のディレクトリを書けば生成が止まること
- 見本の設定（`examples/minimal.json`）から頁が生成できること
- 目録の生成で、頁四つと JSON と BibTeX が出て、JSON が設定の作品をすべて挙げること
- 見た目の決まり（字の大きさの段・幅・指し色・印刷・顔写真・最初の一文）を、テンプレートと作者の設定が守っていること
- 作者のサイトの意匠（帯・銘・飾り・年表）が、テンプレートと同じ字・幅・色の決まりを守り、長方形と多角形だけで描かれ、作者のサイトの頁にだけ当たること。年表の行と合計が、`register-timeline.json` と合うこと
- 奥行きが四つの段の変数だけで付き、光が左上から当たり、浮くのは指したときと焦点のときだけで、動きを減らす設定と紙では外れること
- 予想のサイトの意匠（帯・渦・飾り・札）が、同じ字・幅・色・影の決まりを守り、長方形と道だけで描かれ、数が φ の式どおりで、予想のサイトの頁にだけ当たること
- 図解の点・線・帯・時期の数が、`catalog.json`・`golden-window.js`・次元の写しと合い、どの図にも字の説明があり、色が頁の変数だけであること
- この検査が名乗る件数が、README と CI の仕事の名前で実際と合うこと

空振りでないことは確認済みです。色名を入れる、欄を消す、`http://` を混ぜる、領域を足したのに出ないようにする、テンプレートに新しい印を足す、外部 script を混ぜる —— 六通り壊して六通りとも落ちました。

## ライセンス

MIT License

このリポジトリが引き、または引用を確かめるために置いている他人の文は、CC BY 4.0 でも MIT でも許諾しておらず、それぞれの権利者のものです。

## 制作について

[![Built with Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-D97757?style=for-the-badge)](https://claude.com/claude-code)

本リポジトリの実装（`build.js` / `templates/page.html`）は、言語モデルによるコーディング支援ツール
**Claude Code**（Anthropic）を使用して制作しています。設計・内容の確認および最終的な
判断は制作者本人が行っています。

制作過程はリポジトリの履歴から確認できます。

| 確認できること | 方法 |
| --- | --- |
| どのコミットが支援を受けたものか | `git log --author=Claude` |
| 各コミットに紐づく作業セッション | コミットメッセージ末尾の `Claude-Session:` トレーラ |
| 共同作成の記録 | コミットメッセージ末尾の `Co-authored-by:` トレーラ |

言語モデルの使い方を、全リポジトリで同じ形の表にしています。

| 道具 | 使ったところ | 確かめた人 |
| --- | --- | --- |
| Claude Code（Anthropic） | `build.js`・`build_catalog.js`・`build_papers.js`・`templates/page.html`・`verification/` の実装、設定ファイルの文の起こし | 著者 |

なお、**生成されるページ側にはこの表示を入れていません**。生成物は利用者自身の
プロフィールであり、その制作手段を勝手に表明すべきではないためです。

## 安全の問題

[SECURITY.md](SECURITY.md) にあります。
誤りの知らせは、issue の「誤りの知らせ」の様式で受けます。

## 運営理念・声明

<!-- 声明:ここから -->
このリポジトリには、根本卓哉の[運営理念・声明](https://cpsbvbng26-dotcom.vercel.app/notes/mission.html)が掛かります。
声明は、運営の考え方を述べたものです。それ自体で、運営者にも、読む人その他の誰にも、権利や義務を生じさせません。
適用されるのは、このリポジトリのライセンスと、[免責事項](https://github.com/cpsbvbng26-dotcom/cpsbvbng26-dotcom/blob/main/DISCLAIMER.md)が挙げるリポジトリではその免責事項です。声明とそれらが食い違うときは、それらが優先します。
この節で「現在」と書いたことは、声明の頁の最終更新の日の時点のことです。
運営者は、現在、弁護士その他の専門家に依頼していません。声明と免責事項は、現在、弁護士の確認を受けていません。
紛争が生じたときは、運営者は、必要に応じて弁護士その他の専門家に相談したうえで、日本の法令（国際的な事件の裁判管轄と準拠法についての定めを含む）に沿って対応します。これは、誰かに対する警告ではありません。
全文は、[サイトの頁](https://cpsbvbng26-dotcom.vercel.app/notes/mission.html)と、cpsbvbng26-dotcom の [docs/mission.md](https://github.com/cpsbvbng26-dotcom/cpsbvbng26-dotcom/blob/main/docs/mission.md) にあります。
<!-- 声明:ここまで -->

責任は、法令の定めるとおりです。説明は[免責事項](https://github.com/cpsbvbng26-dotcom/cpsbvbng26-dotcom/blob/main/DISCLAIMER.md)にあります。
