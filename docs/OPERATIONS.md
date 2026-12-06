# 運用ガイド

## コンテンツの種類（articles と pages）

`content/` の下には2種類の Markdown があります。普段書くのは articles だけです。

| | `content/articles/` | `content/pages/` |
| --- | --- | --- |
| 用途 | ブログ記事（増え続ける） | 固定ページ（サイトの案内。現在は About のみ） |
| 日付・ジャンル・タグ | あり | なし |
| 一覧・RSS・ジャンル/タグ別ページ | 載る | 載らない |
| 検索・関連記事・感想フォーム | 対象 | 対象外 |
| URL | `/{lang}/articles/<article_id>/`（自動生成） | `/{lang}/about/` など（ページごとに用意） |
| 追加方法 | ファイルを置くだけ（[ARTICLE_GUIDE.md](ARTICLE_GUIDE.md)） | Markdown に加え、表示用ページ `src/pages/[lang]/<名前>.astro` を作る（`about.astro` をコピーして `getPage('<page_id>', lang)` の ID を変える） |

> 紛らわしい名前に注意: `src/pages/` は Astro の決まりで「URLとページの組み立て方」を書く**プログラム**の置き場所です。
> `content/pages/` は**文章**の置き場所で、両者は別物です。

## ローカルで確認する

以下はすべて **WSL（Ubuntu）のターミナル**で実行します。VS Code のターミナルが PowerShell の場合は、
先に `wsl` と入力して Ubuntu 側に入ってください（Windows 側の npm では動きません）。

```bash
cd ~/ProjectsDev/others/blog/the-unobvious
nvm use        # Node 24 に切り替え（.nvmrc を読む）
```

### 記事を書く・デザインを変えるとき（普段）

```bash
npm run dev
```

- Windows のブラウザで http://localhost:4321/the-unobvious/ja/ を開いたままにする。
- Markdown・CSS・コンポーネントを保存すると自動で再読み込みされる（サーバーの再起動は不要）。
- 下書き（`draft: true`）も「下書き」バッジ付きで表示される。
- 止めるときは `Ctrl + C`。PC を再起動したら再度 `npm run dev`。
- **検索はこのモードでは動かない**（下記の本番確認で試す）。

デザイン確認のコツ:

- ダーク / ライト: ヘッダーの月・太陽アイコンで切り替え。
- スマホ表示: ブラウザで `F12` →「デバイス切り替え」（`Ctrl + Shift + M`）で幅を変える。
- 主な変更箇所: 配色・フォントは `src/styles/global.css` の `@theme`、レイアウト・部品は `src/components/`。

### 検索も含めて本番と同じ状態で見るとき

```bash
npm run build     # 本番用に全ページ生成＋検索インデックス作成（dist/）
npm run preview   # http://localhost:4321/the-unobvious/ で確認
```

本番と同じなので、下書きは表示されません。

### 公開前のチェック

```bash
npm run check && npm run build
```

両方成功すれば、`git push` しても GitHub 側のビルドで失敗することはまずありません
（ジャンル・タグの書き間違いなどもここでエラーになります）。

| やりたいこと | コマンド |
| --- | --- |
| 書きながら・デザインしながら見る | `npm run dev` |
| 検索まで含めて最終確認 | `npm run build` → `npm run preview` |
| 公開 | `npm run check && npm run build` が通ったら `git push` |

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

## 感想フォームを設定する

読者の感想・誤りの指摘は Google フォームで受け付けます（無料・アカウント不要で送信可）。
回答はあなただけが見られ、サイトには公開されません。`src/config.ts` の `FEEDBACK.formUrl` を設定すると、
各記事の末尾に「感想・ご指摘」欄とフォームへのリンクが表示されます。空の間は表示されません。

### 1. フォームを作る

1. https://forms.google.com で新しいフォームを作る。
   英日両方の読者が使うので、タイトルや質問は併記がおすすめ（例: 「感想・ご指摘 / Feedback」）。
2. 質問の例:
   - **記事 / Article**（記述式・短文）← 記事URLが自動入力される欄
   - **感想・ご指摘 / Message**（段落・必須）
   - **お名前 / Name**（任意）
   - **返信先メール / Email**（任意。返信が必要な人だけ）
3. 右上の「送信」→ リンクのアイコン → 「URLを短縮」は**オフ**のまま URL をコピーする
   （`https://docs.google.com/forms/d/e/.../viewform` の形）。
4. 回答の通知が欲しい場合: 「回答」タブ → ︙ →「新しい回答についてのメール通知を受け取る」。

### 2. 記事URLの自動入力を設定する（任意）

どの記事への感想かが分かるよう、「記事」欄に記事URLを自動入力できます。

1. フォーム編集画面の右上 ︙ →「事前入力した URL を取得」を開く。
2. 「記事」欄に `test` と入力し、「リンクを取得」→「リンクをコピー」。
3. コピーしたURLの中の `entry.123456789=test` の `entry.123456789` 部分が質問のIDです。

### 3. サイトに設定する

```ts
// src/config.ts
export const FEEDBACK = {
	formUrl: 'https://docs.google.com/forms/d/e/1FAIpQL.../viewform',
	articleFieldId: 'entry.123456789', // 自動入力しない場合は ''
};
```

`npm run dev` で記事末尾に欄が出ること、リンク先のフォームに記事URLが入っていることを確認して push します。

### 運用のヒント

- 回答はフォームの「回答」タブ、またはスプレッドシート連携で一覧できます。
- 誤りの指摘を受けて記事を直したら、`updated_at` を更新し、必要なら本文に訂正の注記を入れます。
- フォームを止めたいときは、フォーム側で「回答を受け付けない」にするか、`formUrl` を空に戻します。

## コメント（giscus）を有効にする（任意）

giscus は GitHub Discussions をコメント欄として使う無料サービスです。
**コメントするには GitHub アカウントが必要**なため、本サイトでは感想フォームを基本とし、giscus は未設定にしています。
技術寄りの読者向けに公開コメント欄も欲しくなった場合に、以下の手順で併用できます。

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
| 感想フォーム・giscus | `src/config.ts` の `FEEDBACK` / `GISCUS` |
| UI の文言 | `src/i18n/ui.ts`（en / ja 両方） |
| 配色・フォント | `src/styles/global.css` の `@theme` |
| About ページ | `content/pages/about/{en,ja}.md` |
| OGP 既定画像 | `public/og-default.png`（1200×630） |
| 公開URL・独自ドメイン | `astro.config.mjs`（Actions 上では自動設定） |
