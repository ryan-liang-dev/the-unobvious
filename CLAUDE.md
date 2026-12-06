# CLAUDE.md

AI（Claude Code など）がこのリポジトリを変更するときのガイドです。

## プロジェクト概要

「The Unobvious」— 非直感的な真実、科学的知見、人間心理、社会の仕組みを蓄積・公開する個人ブログ。

- Astro 7（静的サイト生成）+ TypeScript（strict）+ Tailwind CSS v4
- 英語（デフォルト）/ 日本語。URL は `/{en|ja}/...`
- GitHub Pages のサブディレクトリ `/the-unobvious/` に GitHub Actions でデプロイ
- 外部DB・バックエンドなし。有料サービスは使わない

詳細: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)、記事運用: [docs/ARTICLE_GUIDE.md](docs/ARTICLE_GUIDE.md)、
マスター・コメント・Medium: [docs/OPERATIONS.md](docs/OPERATIONS.md)

## コマンド

```bash
npm run dev       # 開発サーバー（http://localhost:4321/the-unobvious/）。検索は動かない
npm run check     # 型チェック
npm run build     # 本番ビルド + Pagefind インデックス生成
npm run preview   # ビルド結果の確認（検索も動く）
```

Node は `.nvmrc`（24）。開発サーバーをバックグラウンドで起動する場合は `npx astro dev --background`
（停止: `npx astro dev stop`、ログ: `npx astro dev logs`）。

**変更後は必ず `npm run check` と `npm run build` の両方が成功することを確認すること。**

## 設計ルール

1. **コンテンツとコードを分離する。** 記事・固定ページ・マスターは `content/` に置き、`src/` に文章を書かない。
   UI文言は `src/i18n/ui.ts` の辞書に置く（コンポーネントに英語/日本語を直書きしない）。
2. **記事の追加でコードを変更しない構成を保つ。** 新しい記事・ジャンル・タグがコード修正なしで反映されること。
3. **記事は `src/lib/articles.ts` 経由で取得する。** `getCollection('articles')` をページから直接呼ばない
   （下書き除外と整合性検証が漏れる）。
4. **サイト内リンクは `src/lib/url.ts`（`paths.*` / `withBase` / `langUrl`）で生成する。**
   `/en/...` のような絶対パスや `href="/..."` を直書きしない（base パスが壊れる）。
5. **UI文言を追加するときは `ui.ts` の en と ja の両方に追加する。** ja は型で縛られている。
6. **新しい言語を足す場合**は `src/i18n/languages.ts`・`ui.ts`・`astro.config.mjs`（sitemap i18n）・
   `url.ts` の `switchLangPath` の正規表現・マスター YAML の `name`/`description` スキーマを合わせて変更する。
7. **過剰な抽象化・不要なライブラリを避ける。** 依存を増やす前に、既存の Astro / Tailwind 機能で足りないか検討する。
8. 静的サイトであること（SSR アダプタ・API ルート・外部DBを導入しない）。
9. デザインはシンプルで知的な印象を保つ（配色は `global.css` の `@theme` のトークンを使う。任意の色を直書きしない）。

## AI による変更時の注意事項

- **記事本文を勝手に書き換えない。** 誤字修正や体裁調整を頼まれた場合も、主張・数値・出典の意味を変えない。
  事実関係に疑問があれば変更せずに指摘する。
- **記事を新規作成する場合**は `templates/article.md` に従い、`draft: true` で作成する（公開判断は人間が行う）。
  事実・数値・人名・年号は確かなものだけを書き、通説の史実性が怪しい場合はそう明記する。
- **`article_id`・ジャンル/タグの `id` を変更しない。** URL・コメントスレッド・外部リンクが切れる。
- 英語版と日本語版の両方がある記事を修正したら、もう一方の言語版にも同じ修正が必要か確認する。
- マスター（`content/masters/*.yaml`）から ID を削除する前に、参照している記事がないか `grep` で確認する。
- `src/config.ts` の `GISCUS` に値を入れる・リポジトリを公開する・push するなど外部に影響する操作は、
  ユーザーの確認を得てから行う。
- `dist/`・`.astro/`・`node_modules/` は生成物。編集しない。
- 生成された下書き記事やテスト用の一時ファイルを `content/` に残さない。
