---
# ===== 記事テンプレート =====
# 使い方: content/articles/<article_id>/<language>.md としてコピーし、各項目を書き換える。
# 詳細は docs/ARTICLE_GUIDE.md を参照。このコメント行は削除してよい。

# 記事ID。半角英小文字・数字・ハイフンのみ。フォルダ名と一致させる。URLになるので公開後は変更しない。
# 英語版と日本語版で同じ値にすると、翻訳として紐づく。
article_id: my-article-id

title: 記事タイトル
# 一覧・検索結果・OGP・meta description に使われる要約（120〜160字程度が目安）
description: 記事の要約を1〜2文で書く。

# en または ja。ファイル名（en.md / ja.md）と一致させる。
language: ja

# 公開日（YYYY-MM-DD）。一覧はこの日付の新しい順。
published_at: 2026-01-01
# 更新日。内容を大きく直したときだけ設定する（不要なら行ごと削除）。
# updated_at: 2026-01-15

# ジャンルID（1つ）。content/masters/genres.yaml に存在するIDのみ。
genre_id: science
# タグID（複数可）。content/masters/tags.yaml に存在するIDのみ。
tags: [statistics]

# true の間は開発サーバーでのみ表示され、本番には一切出ない。
draft: true
# Medium へ転載する予定なら true（目印。自動転載はしない。docs/OPERATIONS.md 参照）
publish_to_medium: false
---

導入：読者が持っているであろう「直感的な答え」を提示する。

## 直感はなぜ外れるのか

本文。見出しは `##`（h2）から始める（h1 はタイトルとして自動で表示される）。

## 実際にはどうなっているのか

根拠・データ・出典を示す。逸話の史実性が怪しい場合はそう明記する。

## まとめ

読者が持ち帰れる一つの問い、または原則。
