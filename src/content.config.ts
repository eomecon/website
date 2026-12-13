import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { LOCALES } from './i18n';

const blog = defineCollection({
  // Entry ids come from the file name and must be unique across the whole collection,
  // so a post translated into another language needs its own file name.
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    lang: z.enum(LOCALES),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const docs = defineCollection({
  // Ids are relative to src/content/docs, so xylem/guide-cli.md becomes "xylem/guide-cli"
  // and the URL is /{lang}/docs/xylem/guide-cli.
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** URL 里的名字，同一篇文档的各语言版本共用一个 page（避开 loader 自带的 slug 字段） */
    page: z.string(),
    section: z.enum(['guide', 'design', 'dev']),
    order: z.number(),
    lang: z.enum(LOCALES),
  }),
});

export const collections = { blog, docs };
