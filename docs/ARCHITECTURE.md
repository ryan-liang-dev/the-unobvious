# アーキテクチャ

## 全体像

- **静的サイト**: Astro がビルド時にすべてのページを HTML として生成します。サーバー・DB はありません。
- **コンテンツとコードの分離**: 記事・固定ページ・マスターデータは `content/`、アプリケーションは `src/`。
- **ホスティング**: GitHub Pages（プロジェクトサイト `/the-unobvious/` のサブディレクトリ配信）。
- **外部サービス**: Google フォーム（感想受付）と giscus（任意）のみ。いずれも無料で、未設定でもサイトは動作します。

## ディレクトリ構成

```
.
├── content/                    # ★コンテンツ（ここだけ触れば記事運用できる）
│   ├── articles/<article_id>/<lang>.md   記事
│   ├── pages/<page_id>/<lang>.md         固定ページ（About）
│   └── masters/
│       ├── genres.yaml                   ジャンルマスター
│       └── tags.yaml                     タグマスター
├── src/
│   ├── content.config.ts       # コレクション定義とスキーマ（Zod）
│   ├── config.ts               # サイト設定・giscus 設定
│   ├── i18n/
│   │   ├── languages.ts        # 対応言語・ラベル・ロケール
│   │   └── ui.ts               # UI文言辞書（en / ja）
│   ├── lib/
│   │   ├── articles.ts         # 記事取得・下書き除外・整合性検証・翻訳/関連記事
│   │   └── url.ts              # base パス対応のURL生成
│   ├── components/             # 表示部品（Header, ArticleList, Giscus など）
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro         # / → /en/ リダイレクト
│   │   ├── 404.astro
│   │   └── [lang]/             # 全ページを言語ごとに生成
│   │       ├── index.astro             トップ
│   │       ├── articles/index.astro    記事一覧
│   │       ├── articles/[id].astro     記事詳細
│   │       ├── genres/index.astro, genres/[id].astro
│   │       ├── tags/index.astro, tags/[id].astro
│   │       ├── search.astro            検索（Pagefind UI）
│   │       ├── random.astro            ランダム記事
│   │       ├── about.astro
│   │       └── rss.xml.ts              言語別 RSS
│   └── styles/global.css       # Tailwind v4 テーマ・ダークモード・本文スタイル
├── public/                     # favicon, OGP画像（そのまま配信）
├── templates/article.md        # 記事テンプレート
├── docs/                       # ドキュメント
├── .github/workflows/deploy.yml
└── astro.config.mjs            # site / base / sitemap / Tailwind
```

## URL 設計

| ページ | URL |
| --- | --- |
| トップ | `/{lang}/` |
| 記事一覧 | `/{lang}/articles/` |
| 記事詳細 | `/{lang}/articles/{article_id}/` |
| ジャンル一覧 / 別 | `/{lang}/genres/`, `/{lang}/genres/{genre_id}/` |
| タグ一覧 / 別 | `/{lang}/tags/`, `/{lang}/tags/{tag_id}/` |
| 検索 | `/{lang}/search/`（`?q=` で初期クエリ） |
| ランダム | `/{lang}/random/`（noindex、sitemap 除外） |
| About | `/{lang}/about/` |
| RSS | `/{lang}/rss.xml` |
| sitemap | `/sitemap-index.xml` |

`{lang}` は `en` または `ja`。実際の公開URLにはすべて base（`/the-unobvious`）が前置されます。
両言語ともプレフィックス付きにしたのは、1つの `[lang]` 動的ルートで全ページを生成でき、
ページ実装の重複がなくなるためです。ルート `/` はデフォルト言語（英語）にリダイレクトします。

## 設計上の判断

### コンテンツの検証

- **スキーマ検証**（`src/content.config.ts`）: 型・必須項目・ID形式・日付の前後関係を Zod で検証。
- **参照整合性**（`src/lib/articles.ts` の `validateArticles`）: ジャンル/タグIDの存在、
  `article_id + language` の一意性、ファイル配置を検証。違反があると全件まとめて例外を投げ、ビルドを止めます。
- ページは `getCollection('articles')` を直接呼ばず、必ず `getArticles()` を経由します。
  これで「下書き除外」と「検証」が漏れなく適用されます。

### 多言語

- 記事は言語ごとに独立した Markdown。`article_id` が同じものを翻訳とみなします。
- 一覧系ページは常に両言語に存在するため、言語切り替えは同じパスの別言語へ。
- 記事ページは翻訳が存在する言語にのみリンクし、`hreflang` も存在する言語分だけ出力します。
- UI文言は `src/i18n/ui.ts` の辞書。英語のキーを基準に日本語の型を縛っているので、訳し忘れは型エラーになります。

### 検索（Pagefind）

- ビルド後に `pagefind --site dist` が HTML を解析してインデックスを生成します（外部サービス不要）。
- 記事本文の要素にのみ `data-pagefind-body` を付けているため、一覧ページ等はインデックスされません。
- `<html lang>` ごとに別インデックスが作られ、日本語ページからは日本語記事のみが検索されます。

### 関連記事

同じ言語の記事を「共通タグ数 × 2 + 同一ジャンル 1」でスコアリングし、上位（既定3件）を表示します。
スコア0の記事は出しません。件数は `src/config.ts` の `relatedCount`。

### 感想フォーム

読者の反応は、記事末尾から Google フォームへリンクして受け付けます（`src/components/Feedback.astro`）。
サーバー・DB を持たない方針と、GitHub アカウントを持たない読者への配慮を両立するための選択です。
`src/config.ts` の `FEEDBACK.articleFieldId` を設定すると、フォームの事前入力機能で記事URLを自動入力します。
`formUrl` が空の間は何も描画しません。

### コメント（giscus、任意）

`mapping: specific` + `term: article_id` で Discussion を特定するため、英日の記事が同じスレッドを共有します。
`src/config.ts` の `GISCUS` が空の間はコメント欄自体を描画しません。

### スタイル

- Tailwind CSS v4（`@tailwindcss/vite`）と `@tailwindcss/typography`。
- 配色は `global.css` の `@theme` で定義（紙とインクのイメージ、アクセントは朱色）。
- フォントはシステムフォントのみ（Webフォントの外部読み込みなし）。見出しは明朝/セリフ、本文はゴシック/サンセリフ。
- ダークモードは `<html class="dark">`。初期値は OS 設定、切り替え結果は `localStorage` に保存。

### 依存ライブラリ

必要最小限に留めています: `astro`, `@astrojs/rss`, `@astrojs/sitemap`, `tailwindcss`,
`@tailwindcss/vite`, `@tailwindcss/typography`, `sharp`（Astro の画像処理）、
開発用に `@astrojs/check`, `typescript`, `pagefind`。
