# 記事ガイド

記事の作成・翻訳・修正・公開の手順です。記事の追加にプログラムの修正は不要です。

## 1. ファイルの置き場所

```
content/articles/
└── <article_id>/
    ├── en.md   ← 英語版
    └── ja.md   ← 日本語版
```

- フォルダ名 = `article_id`、ファイル名 = `language`。これ以外の配置はビルドエラーになります。
- 片方の言語だけでも公開できます（例: `content/articles/cobra-effect/ja.md` のみ）。
- 記事のURLは `/<language>/articles/<article_id>/` です。

## 2. 新しい記事を書く

1. `article_id` を決める（半角英小文字・数字・ハイフン。例: `survivorship-bias`）。
   URLになるため、公開後は変更しないでください。
2. フォルダを作り、テンプレートをコピーする。

   ```bash
   mkdir content/articles/my-article-id
   cp templates/article.md content/articles/my-article-id/en.md
   ```

3. フロントマター（先頭の `---` で囲まれた部分）を埋め、本文を書く。
4. `npm run dev` で表示を確認する（`draft: true` のままでも開発サーバーでは表示されます）。

### フロントマター項目

| 項目 | 必須 | 説明 |
| --- | --- | --- |
| `article_id` | ✔ | 記事ID。フォルダ名と同じ。英日で共通にすると翻訳として紐づく |
| `title` | ✔ | タイトル |
| `description` | ✔ | 要約。一覧・検索結果・OGP・meta description に使われる |
| `language` | ✔ | `en` または `ja`。ファイル名と同じ |
| `published_at` | ✔ | 公開日 `YYYY-MM-DD`。一覧は新しい順 |
| `updated_at` | | 更新日。`published_at` 以降の日付 |
| `genre_id` | ✔ | ジャンルID（1つ）。`content/masters/genres.yaml` に存在するもの |
| `tags` | | タグIDの配列。`content/masters/tags.yaml` に存在するもの。既定は `[]` |
| `draft` | | `true` なら本番に出さない。既定は `false` |
| `publish_to_medium` | | Medium 転載予定の目印。既定は `false` |

存在しないジャンル・タグを指定すると、ビルド時にエラーになります。
新しいジャンル・タグが必要な場合は先に [OPERATIONS.md](OPERATIONS.md) の手順でマスターに追加してください。

### 本文の書き方

- 通常の Markdown（GitHub Flavored Markdown：表・取り消し線なども可）。
- 見出しは `##` から始める（`#` はタイトルとして自動表示されるため使わない）。
- 画像は記事フォルダに置き、相対パスで参照できます: `![説明](./figure.png)`
- 数式記法（`$...$`）には対応していません。必要なら平文か画像で表現してください。
- 逸話や通説を扱うときは、史料・出典の確かさに触れる（サイトの方針）。

## 3. 翻訳する

1. 既存記事と**同じ** `article_id` のフォルダに、もう一方の言語ファイルを作る。

   ```bash
   cp content/articles/braess-paradox/en.md content/articles/braess-paradox/ja.md
   ```

2. `language` を書き換え、`title` / `description` / 本文を翻訳する。
3. `genre_id` / `tags` は原則として原文と揃える。`published_at` は翻訳の公開日にしてよい。

翻訳が公開されると、自動的に次が有効になります（コード修正不要）。

- ヘッダーの EN / JP 切り替えが対応記事へのリンクになる（翻訳がない記事ではグレー表示で押せない）
- 記事冒頭に「この記事は英語でも読めます」等の案内リンク
- `hreflang` と sitemap の言語代替リンク
- giscus のコメントスレッドは英日で共通

## 4. 修正する

- 誤字などの軽微な修正: そのまま編集して push。
- 内容を大きく改訂したとき: `updated_at` を設定（または更新）する。記事ページに更新日が表示されます。
- `article_id` やファイルの場所は変えない（URL・コメントスレッド・外部リンクが切れるため）。

## 5. 公開する

1. `draft: false` にする。
2. ローカルで確認する。

   ```bash
   npm run check
   npm run build
   npm run preview   # 検索結果にも出ることを確認
   ```

3. コミットして `main` に push する。GitHub Actions が自動でデプロイします（数分）。

### 下書きの扱い

`draft: true` の記事は本番ビルドから完全に除外されます。記事ページ・一覧・タグ/ジャンル別一覧・
RSS・sitemap・検索インデックス・ランダム記事のいずれにも含まれません。
開発サーバーでは「下書き」バッジ付きで表示され、`noindex` が付きます。

> 注意: 下書きでもファイル自体は GitHub リポジトリに push すれば公開リポジトリ上で読めます。
> 人に見られたくない草稿はコミットしないか、別ブランチで管理してください。

## 6. 公開を取り下げる

`draft: true` に戻すか、ファイルを削除して push します。
外部からリンクされている可能性がある場合、削除よりも本文に訂正・撤回の注記を入れるほうが親切です。
