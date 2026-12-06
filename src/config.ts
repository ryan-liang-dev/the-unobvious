/**
 * サイト全体の設定。コンテンツではなく「サイトの性格」に関わる値だけを置く。
 */
import type { Lang } from './i18n/languages';

export const SITE = {
	title: 'The Unobvious',
	description: {
		en: 'Counterintuitive truths about science, the human mind, and how society really works.',
		ja: '科学的知見、人間心理、社会の仕組みにひそむ、直感に反する真実を集めるブログ。',
	} satisfies Record<Lang, string>,
	author: 'The Unobvious',
	/** 新着として表示する記事数 */
	latestCount: 6,
	/** 関連記事の最大表示数 */
	relatedCount: 3,
};

/**
 * giscus（GitHub Discussions を使ったコメント）の設定。
 * https://giscus.app で値を取得して設定する。repo / repoId / category / categoryId の
 * いずれかが空の場合、コメント欄は表示されない（サイトは通常どおり動作する）。
 *
 * mapping は "specific" 固定で、term に article_id を渡す。
 * これにより英語版と日本語版の記事が同じ Discussion（コメントスレッド）を共有する。
 */
export const GISCUS = {
	repo: '', // 例: 'ryan-liang-dev/the-unobvious'
	repoId: '', // 例: 'R_kgDO...'
	category: '', // 例: 'Comments'
	categoryId: '', // 例: 'DIC_kwDO...'
	reactionsEnabled: true,
};

export function isGiscusConfigured(): boolean {
	return Boolean(GISCUS.repo && GISCUS.repoId && GISCUS.category && GISCUS.categoryId);
}
