/** サポートする言語。先頭がデフォルト言語。 */
export const LANGUAGES = ['en', 'ja'] as const;
export type Lang = (typeof LANGUAGES)[number];
export const DEFAULT_LANG: Lang = 'en';

/** ヘッダーの切り替えボタンに表示するラベル */
export const LANGUAGE_LABELS: Record<Lang, string> = {
	en: 'EN',
	ja: 'JP',
};

/** Intl・OGP 用のロケール */
export const LOCALES: Record<Lang, string> = {
	en: 'en-US',
	ja: 'ja-JP',
};

export function isLang(value: unknown): value is Lang {
	return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);
}

export function otherLang(lang: Lang): Lang {
	return lang === 'en' ? 'ja' : 'en';
}

/** [lang] 動的ルートの getStaticPaths 用 */
export function langPaths() {
	return LANGUAGES.map((lang) => ({ params: { lang } }));
}
