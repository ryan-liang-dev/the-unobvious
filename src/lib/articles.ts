/**
 * 記事・マスターデータの取得と検証。
 * ページコンポーネントは getCollection('articles') を直接呼ばず、必ずこのモジュールを経由する
 * （下書きの除外と整合性チェックを一箇所に集約するため）。
 */
import { type CollectionEntry, getCollection } from 'astro:content';
import { type Lang, LANGUAGES } from '../i18n/languages';

export type Article = CollectionEntry<'articles'>;
export type Genre = CollectionEntry<'genres'>;
export type Tag = CollectionEntry<'tags'>;
export type Page = CollectionEntry<'pages'>;

/** 下書きは開発サーバー（npm run dev）でのみ表示し、本番ビルドには一切含めない */
export const SHOW_DRAFTS = import.meta.env.DEV;

/**
 * 記事データの整合性を検証する。問題があれば全件をまとめて例外にする（ビルド失敗）。
 * - genre_id / tags が content/masters/*.yaml に存在すること
 * - article_id + language の組み合わせが一意であること
 * - ファイルの配置が content/articles/<article_id>/<language>.md であること
 */
function validateArticles(articles: Article[], genreIds: Set<string>, tagIds: Set<string>): void {
	const errors: string[] = [];
	const seen = new Map<string, string>();

	for (const { id, data, filePath } of articles) {
		const where = filePath ?? id;
		const key = `${data.article_id}/${data.language}`;

		const duplicate = seen.get(key);
		if (duplicate) {
			errors.push(`${where}: article_id "${data.article_id}" + language "${data.language}" が ${duplicate} と重複しています`);
		}
		seen.set(key, where);

		if (id !== key) {
			errors.push(`${where}: ファイルは content/articles/${data.article_id}/${data.language}.md に配置してください`);
		}
		if (!genreIds.has(data.genre_id)) {
			errors.push(`${where}: 未定義の genre_id "${data.genre_id}"（content/masters/genres.yaml に追加してください）`);
		}
		for (const tag of data.tags) {
			if (!tagIds.has(tag)) {
				errors.push(`${where}: 未定義のタグ "${tag}"（content/masters/tags.yaml に追加してください）`);
			}
		}
		if (new Set(data.tags).size !== data.tags.length) {
			errors.push(`${where}: tags に重複があります`);
		}
	}

	if (errors.length > 0) {
		throw new Error(`記事データの検証に失敗しました:\n  - ${errors.join('\n  - ')}`);
	}
}

async function loadArticles(): Promise<Article[]> {
	const [all, genres, tags] = await Promise.all([getCollection('articles'), getCollection('genres'), getCollection('tags')]);
	validateArticles(all, new Set(genres.map((g) => g.id)), new Set(tags.map((t) => t.id)));
	return all
		.filter((a) => SHOW_DRAFTS || !a.data.draft)
		.sort((a, b) => b.data.published_at.getTime() - a.data.published_at.getTime());
}

/** 公開対象の記事を新しい順で返す。lang を指定するとその言語のみ。 */
export async function getArticles(lang?: Lang): Promise<Article[]> {
	const articles = await loadArticles();
	return lang ? articles.filter((a) => a.data.language === lang) : articles;
}

/** 同じ article_id を持つ他言語の記事（公開対象のもの）を返す */
export function findTranslations(article: Article, all: Article[]): Partial<Record<Lang, Article>> {
	const result: Partial<Record<Lang, Article>> = {};
	for (const lang of LANGUAGES) {
		const found = all.find((a) => a.data.article_id === article.data.article_id && a.data.language === lang);
		if (found) result[lang] = found;
	}
	return result;
}

/**
 * 関連記事を返す。同じ言語の記事から、共通タグ数（×2）+ 同一ジャンル（+1）でスコアリングし、
 * スコアが同じなら新しい順。スコア0の記事は含めない。
 */
export function findRelated(article: Article, all: Article[], limit: number): Article[] {
	const tags = new Set(article.data.tags);
	return all
		.filter((a) => a.data.language === article.data.language && a.data.article_id !== article.data.article_id)
		.map((a) => ({
			a,
			score:
				a.data.tags.filter((tag) => tags.has(tag)).length * 2 + (a.data.genre_id === article.data.genre_id ? 1 : 0),
		}))
		.filter(({ score }) => score > 0)
		.sort((x, y) => y.score - x.score || y.a.data.published_at.getTime() - x.a.data.published_at.getTime())
		.slice(0, limit)
		.map(({ a }) => a);
}

export async function getGenres(): Promise<Genre[]> {
	return getCollection('genres');
}

export async function getTags(): Promise<Tag[]> {
	return getCollection('tags');
}

/** id → マスターの Map */
export async function getMasterMaps(): Promise<{ genres: Map<string, Genre>; tags: Map<string, Tag> }> {
	const [genres, tags] = await Promise.all([getGenres(), getTags()]);
	return { genres: new Map(genres.map((g) => [g.id, g])), tags: new Map(tags.map((t) => [t.id, t])) };
}

export async function getPage(pageId: string, lang: Lang): Promise<Page> {
	const pages = await getCollection('pages');
	const page = pages.find((p) => p.data.page_id === pageId && p.data.language === lang);
	if (!page) throw new Error(`固定ページ content/pages/${pageId}/${lang}.md が見つかりません`);
	return page;
}
