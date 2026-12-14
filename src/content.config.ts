import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tag = z.object({
  name: z.string(),
  kind: z.enum(['eng', 'data']).default('eng'),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    /** Shared across languages; used by the language switch and "next project". */
    key: z.string(),
    /** Localized URL slug. */
    urlSlug: z.string(),
    title: z.string(),
    summary: z.string(),
    /** Small caps line above the title: "Personal project", "Ágora Datalab"… */
    label: z.string(),
    kind: z.enum(['personal', 'work']),
    role: z.string(),
    period: z.string().optional(),
    team: z.string().optional(),
    stack: z.array(z.string()),
    tags: z.array(tag),
    diagram: z.string().optional(),
    diagramAlt: z.string().optional(),
    links: z
      .object({
        demo: z.string().optional(),
        code: z.string().optional(),
        slides: z.string().optional(),
      })
      .default({}),
    order: z.number(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    /** Short status line, e.g. "Beta · 4 club teams". */
    status: z.string().optional(),
    /** For the featured block on the home page. */
    pitch: z.string().optional(),
    problem: z.string().optional(),
    built: z.string().optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    companyNote: z.string().optional(),
    role: z.string(),
    period: z.string(),
    location: z.string(),
    current: z.boolean().default(false),
    summary: z.string(),
    projects: z.array(z.string()).default([]),
    extra: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { projects, experience };
