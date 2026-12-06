# 運用ガイド

## ジャンルを追加する

`content/masters/genres.yaml` に1件追加します。コード修正は不要です。

```yaml
- id: economics-history          # 半角英小文字・数字・ハイフン。URLになる
  name:
    en: Economic History
    ja: 経済史
  description:
    en: How economies changed, and why.
    ja: 経済がどう変わってきたのか、その理由。
```

- `name` と `description` は英日とも必須です（欠けるとビルドエラー）。
- 追加すると `/en/genres/<id>/` と `/ja/genres/<id>/` が自動生成されます（記事0件でも生成）。
- 表示順は YAML の記述順です。

### 変更・削除するとき

- `id` の変更は URL 変更になるため原則避けてください。どうしても変える場合は、
  そのIDを使っている記事の `genre_id` をすべて書き換えてください（残っているとビルドエラー）。
- 削除も同様に、参照している記事がないことが条件です。

```bash
grep -rn "genre_id: science" content/articles   # 参照している記事を探す
```

## タグを追加する

`content/masters/tags.yaml` に同じ形式で追加します。

```yaml
- id: behavioral-economics
  name:
    en: Behavioral Economics
    ja: 行動経済学
  description:
    en: Economics that takes human psychology seriously.
    ja: 人間の心理を前提にした経済学。
```

タグ一覧ページでは記事数の多い順に表示されます。変更・削除時の注意はジャンルと同じです。

```bash
grep -rln "behavioral-economics" content/articles
```

## コメント（giscus）を有効にする

giscus は GitHub Discussions をコメント欄として使う無料サービスです。

1. GitHub リポジトリ（公開リポジトリである必要があります）で Discussions を有効にする
   - **Settings → General → Features → Discussions** にチェック
2. コメント用のカテゴリを作る（例: `Comments`、形式は **Announcement** 推奨。
   Announcement にすると、新しいスレッドを作れるのは giscus とメンテナのみになります）
3. giscus アプリをリポジトリにインストールする: https://github.com/apps/giscus
4. https://giscus.app を開き、リポジトリ名とカテゴリを入力して表示される
   `data-repo-id` と `data-category-id` を控える
   - 「ページ ↔ Discussion の対応付け」は何を選んでも構いません（本サイトは `specific` を固定で使います）
5. `src/config.ts` の `GISCUS` を設定して push する

   ```ts
   export const GISCUS = {
     repo: 'ryan-liang-dev/the-unobvious',
     repoId: 'R_kgDO....',
     category: 'Comments',
     categoryId: 'DIC_kwDO....',
     reactionsEnabled: true,
   };
   ```

### 仕組みと管理

- 各記事のコメントは、タイトルが `article_id` の Discussion に保存されます。
  英語版・日本語版は同じ `article_id` なので、同じスレッドを共有します。
- 最初のコメントが投稿された時点で Discussion が自動作成されます。
- コメントの削除・ロック・スパム対応は GitHub の Discussions 画面で行います。
  特定ユーザーのブロックはリポジトリの **Settings → Moderation** から。
- `article_id` を変更するとスレッドとの対応が切れます（Discussion のタイトルを手で直せば復旧できます）。
- コメント欄を止めたいときは `GISCUS` の値を空に戻すだけです。

## Medium へ転載する

Medium は新規の API 連携トークンを発行していないため、自動転載は行いません。
`publish_to_medium: true` は「転載予定」の目印です。

### 転載対象の一覧

```bash
grep -rl "publish_to_medium: true" content/articles
```

### 手順（Medium の Import 機能を使う）

1. 記事を本サイトで公開し、公開URLにアクセスできることを確認する。
2. Medium にログインし、プロフィールメニューの **Stories → Import a story**
   （または https://medium.com/p/import ）を開く。
3. 記事の公開URL（例: `https://ryan-liang-dev.github.io/the-unobvious/en/articles/birthday-paradox/`）を入力して Import。
4. 取り込まれた本文の体裁（表・見出し・画像）を確認して整え、公開する。

Import 機能で取り込んだ記事には、元記事への **canonical URL が自動で設定** されます。
これにより検索エンジンは本サイトを原典として扱い、重複コンテンツの不利益を避けられます。
手動でコピーして投稿する場合は、Medium の記事設定（**More settings → Advanced Settings →
Customize canonical link**）で元記事のURLを必ず指定してください。

転載が済んだら `publish_to_medium` は `true` のままで構いません（目印として残す）。
運用上区別したくなった場合は、別途フロントマター項目を追加してください（スキーマ: `src/content.config.ts`）。

## 定期的なメンテナンス

| 作業 | 方法 |
| --- | --- |
| 依存パッケージの更新 | `npm outdated` → `npm update`。メジャー更新（Astro など）はリリースノートを確認してから |
| 脆弱性確認 | `npm audit` |
| GitHub Actions の更新 | `.github/workflows/deploy.yml` の `actions/*` のメジャーバージョン |
| デプロイ失敗時 | リポジトリの Actions タブでログを確認。ローカルで `npm run check && npm run build` を再現 |

## サイト設定の変更

| 変更したいこと | 場所 |
| --- | --- |
| サイト名・説明・著者・新着件数・関連記事数 | `src/config.ts` |
| UI の文言 | `src/i18n/ui.ts`（en / ja 両方） |
| 配色・フォント | `src/styles/global.css` の `@theme` |
| About ページ | `content/pages/about/{en,ja}.md` |
| OGP 既定画像 | `public/og-default.png`（1200×630） |
| 公開URL・独自ドメイン | `astro.config.mjs`（Actions 上では自動設定） |
