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
 * 感想フォーム（Google フォーム）の設定。記事末尾に「感想・ご指摘を送る」リンクを表示する。
 * formUrl が空の場合は表示されない。設定手順は docs/OPERATIONS.md を参照。
 */
export const FEEDBACK = {
	/** フォームの回答用URL。例: 'https://docs.google.com/forms/d/e/1FAIpQL.../viewform' */
	formUrl: '',
	/**
	 * 記事URLを自動入力する質問のID（任意）。例: 'entry.123456789'
	 * 空の場合は自動入力しない。
	 */
	articleFieldId: '',
};

/** 記事ごとの感想フォームURL。未設定なら null */
export function feedbackFormUrl(articleUrl: string): string | null {
	if (!FEEDBACK.formUrl) return null;
	if (!FEEDBACK.articleFieldId) return FEEDBACK.formUrl;
	const url = new URL(FEEDBACK.formUrl);
	url.searchParams.set('usp', 'pp_url');
	url.searchParams.set(FEEDBACK.articleFieldId, articleUrl);
	return url.href;
}

/**
 * giscus（GitHub Discussions を使ったコメント）の設定。任意。
 * 感想フォームと併用できる（コメントには GitHub アカウントが必要）。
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
