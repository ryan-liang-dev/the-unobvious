import type { Lang } from '../i18n/languages';

/**
 * サイト内リンクは必ずこのファイルの関数で生成する。
 * GitHub Pages のサブディレクトリ（base: /the-unobvious）に対応するため、
 * "/en/..." のような絶対パスを直接書かないこと。
 */
const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

/** base を前置したパスを返す。ディレクトリ形式のパスには末尾スラッシュを付ける。 */
export function withBase(path = ''): string {
	const clean = path.replace(/^\/+/, '');
	if (clean === '') return BASE;
	const hasExtension = /\.[a-z0-9]+$/i.test(clean);
	return BASE + (hasExtension || clean.endsWith('/') ? clean : `${clean}/`);
}

export function langUrl(lang: Lang, path = ''): string {
	return withBase(`${lang}/${path.replace(/^\/+/, '')}`);
}

export const paths = {
	home: (lang: Lang) => langUrl(lang),
	articles: (lang: Lang) => langUrl(lang, 'articles'),
	article: (lang: Lang, articleId: string) => langUrl(lang, `articles/${articleId}`),
	genres: (lang: Lang) => langUrl(lang, 'genres'),
	genre: (lang: Lang, genreId: string) => langUrl(lang, `genres/${genreId}`),
	tags: (lang: Lang) => langUrl(lang, 'tags'),
	tag: (lang: Lang, tagId: string) => langUrl(lang, `tags/${tagId}`),
	search: (lang: Lang) => langUrl(lang, 'search'),
	random: (lang: Lang) => langUrl(lang, 'random'),
	about: (lang: Lang) => langUrl(lang, 'about'),
	rss: (lang: Lang) => langUrl(lang, 'rss.xml'),
};

/**
 * 現在のパスの言語プレフィックスを差し替えたパスを返す（一覧ページ等の言語切り替え用）。
 * 例: /the-unobvious/en/tags/ → /the-unobvious/ja/tags/
 */
export function switchLangPath(pathname: string, to: Lang): string {
	const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\/+/, '');
	const withoutLang = rest.replace(/^(en|ja)(\/|$)/, '');
	return langUrl(to, withoutLang);
}
