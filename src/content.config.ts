/**
 * コンテンツコレクションの定義。
 *
 * コンテンツ本体（記事・固定ページ・マスターデータ）はリポジトリ直下の `content/` に置き、
 * アプリケーションコード（`src/`）と分離している。
 *
 * - articles: content/articles/<article_id>/<language>.md
 * - pages:    content/pages/<page_id>/<language>.md（About など）
 * - genres:   content/masters/genres.yaml
 * - tags:     content/masters/tags.yaml
 *
 * ジャンル・タグIDの存在確認、article_id + language の一意性確認は
 * src/lib/articles.ts の validateArticles() でビルド時に行う（違反時はビルド失敗）。
 */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { LANGUAGES } from './i18n/languages';

const slug = z
	.string()
	.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, '半角英小文字・数字・ハイフンのみ使用できます（例: survivorship-bias）');

const localizedText = z.object({
	en: z.string().min(1),
	ja: z.string().min(1),
});

const master = z.object({
	id: slug,
	name: localizedText,
	description: localizedText,
});

const articles = defineCollection({
	loader: glob({ base: './content/articles', pattern: '**/*.md' }),
	schema: z
		.object({
			article_id: slug,
			title: z.string().min(1),
			description: z.string().min(1),
			language: z.enum(LANGUAGES),
			published_at: z.coerce.date(),
			updated_at: z.coerce.date().optional(),
			genre_id: slug,
			tags: z.array(slug).default([]),
			draft: z.boolean().default(false),
			publish_to_medium: z.boolean().default(false),
		})
		.refine((d) => !d.updated_at || d.updated_at >= d.published_at, {
			message: 'updated_at は published_at 以降の日付にしてください',
			path: ['updated_at'],
		}),
});

const pages = defineCollection({
	loader: glob({ base: './content/pages', pattern: '**/*.md' }),
	schema: z.object({
		page_id: slug,
		title: z.string().min(1),
		description: z.string().min(1),
		language: z.enum(LANGUAGES),
	}),
});

const genres = defineCollection({
	loader: file('./content/masters/genres.yaml'),
	schema: master,
});

const tags = defineCollection({
	loader: file('./content/masters/tags.yaml'),
	schema: master,
});

export const collections = { articles, pages, genres, tags };
