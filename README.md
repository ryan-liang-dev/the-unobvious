# The Unobvious

非直感的な真実、科学的知見、人間心理、社会の仕組みを蓄積・公開する個人ブログです。
Astro（静的サイト生成）+ TypeScript + Tailwind CSS で構築し、GitHub Pages で公開します。

- 英語（デフォルト）/ 日本語の2言語。記事は言語ごとに別ファイルで、`article_id` で紐づけ
- ジャンル・タグは YAML のマスターデータで管理し、ビルド時に整合性を検証
- 全文検索（Pagefind）、RSS、sitemap、OGP、hreflang、ダークモード
- 読者の感想は Google フォームで受付（公開コメント欄 giscus は任意で併用可）

## 必要な環境

| ソフトウェア | バージョン | 備考 |
| --- | --- | --- |
| Node.js | 24（`.nvmrc`） | Astro 7 は Node 22.23.4 以上が必要 |
| npm | Node 同梱 | |
| Git | 任意 | |
| GitHub CLI（`gh`） | 任意 | リポジトリ作成に使用 |

nvm を使っている場合はプロジェクト直下で次を実行します。

```bash
nvm install   # .nvmrc の版をインストール
nvm use
```

## セットアップ

```bash
npm install
```

## ローカル起動

```bash
npm run dev
```

http://localhost:4321/the-unobvious/ を開きます（ルートは `/en/` にリダイレクトされます）。

- 下書き（`draft: true`）の記事は開発サーバーでのみ表示されます。
- **検索は開発サーバーでは動作しません。** 下記のビルド → プレビューで確認してください。

## 型チェック・ビルド・プレビュー

```bash
npm run check     # 型チェック（astro check）
npm run build     # 本番ビルド（dist/）＋検索インデックス生成（pagefind）
npm run preview   # ビルド結果をローカルで配信（検索も動作）
```

記事データに問題がある場合（未定義のジャンル・タグ、`article_id` + `language` の重複、
ファイル配置の誤り）は、ビルドがエラーで停止し、問題の一覧が表示されます。

## デプロイ（GitHub Pages）

`main` ブランチに push すると、GitHub Actions（`.github/workflows/deploy.yml`）が
型チェック → ビルド → GitHub Pages へのデプロイを自動で行います。

### 初回のみ必要な作業

1. GitHub にリポジトリ `the-unobvious` を作成して push する

   ```bash
   gh repo create the-unobvious --public --source=. --remote=origin --push
   ```

2. Pages の公開元を GitHub Actions にする
   - Web: リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に変更
   - または CLI: `gh api -X POST repos/<ユーザー名>/the-unobvious/pages -f build_type=workflow`

3. Actions タブでワークフローの成功を確認し、`https://<ユーザー名>.github.io/the-unobvious/` を開く

### 公開URLの設定

`astro.config.mjs` の `SITE_URL` / `BASE_PATH` が既定値です。GitHub Actions 上では
`actions/configure-pages` が返す値で自動的に上書きされるため、独自ドメインに切り替えた場合も
ワークフローの変更は不要です（ローカルの既定値だけ必要に応じて更新してください）。

## ドキュメント

| ファイル | 内容 |
| --- | --- |
| [docs/ARTICLE_GUIDE.md](docs/ARTICLE_GUIDE.md) | 記事の作成・翻訳・修正・公開方法 |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | ディレクトリ構成と設計思想 |
| [docs/OPERATIONS.md](docs/OPERATIONS.md) | articles と pages の違い、ローカル確認手順、ジャンル・タグ追加、感想フォーム・コメント、Medium 転載 |
| [CLAUDE.md](CLAUDE.md) | AI（Claude Code 等）で変更する際のルール |
| [templates/article.md](templates/article.md) | 記事テンプレート |

## ライセンス

記事コンテンツの著作権は著者に帰属します。コードの再利用については別途定めます。
