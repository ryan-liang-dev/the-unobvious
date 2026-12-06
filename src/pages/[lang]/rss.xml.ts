import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../../config';
import { type Lang, langPaths, LOCALES } from '../../i18n/languages';
import { getArticles, getMasterMaps } from '../../lib/articles';
import { paths } from '../../lib/url';

export const getStaticPaths = langPaths;

/** 言語別の RSS フィード: /en/rss.xml, /ja/rss.xml */
export async function GET(context: APIContext) {
	const lang = context.params.lang as Lang;
	const articles = await getArticles(lang);
	const { tags } = await getMasterMaps();
	return rss({
		title: `${SITE.title} (${lang.toUpperCase()})`,
		description: SITE.description[lang],
		site: new URL(paths.home(lang), context.site ?? context.url.origin).href,
		customData: `<language>${LOCALES[lang]}</language>`,
		items: articles.map((a) => ({
			title: a.data.title,
			description: a.data.description,
			pubDate: a.data.published_at,
			link: paths.article(lang, a.data.article_id),
			categories: a.data.tags.map((id) => tags.get(id)?.data.name[lang] ?? id),
		})),
	});
}
