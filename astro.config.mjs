// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// 公開URL。GitHub Pages のプロジェクトサイト（https://<user>.github.io/the-unobvious/）を前提とする。
// 独自ドメインに移行する場合は SITE_URL を変更し、BASE_PATH を "/" にする。
// GitHub Actions では環境変数で上書きできる（.github/workflows/deploy.yml 参照）。
const SITE_URL = process.env.SITE_URL ?? 'https://ryan-liang-dev.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/the-unobvious';

// https://astro.build/config
export default defineConfig({
	site: SITE_URL,
	base: BASE_PATH,
	trailingSlash: 'always',
	integrations: [
		sitemap({
			// URLの言語プレフィックス（/en/, /ja/）を見て hreflang を付与する
			i18n: {
				defaultLocale: 'en',
				locales: { en: 'en', ja: 'ja' },
			},
			// ルートのリダイレクトページとランダム記事ページ（noindex）は sitemap に含めない
			filter: (page) => {
				const path = new URL(page).pathname;
				return path !== new URL(BASE_PATH.replace(/\/?$/, '/'), SITE_URL).pathname && !/\/(en|ja)\/random\/$/.test(path);
			},
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
