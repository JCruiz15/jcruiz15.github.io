import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type Project = CollectionEntry<'projects'>;

export async function projectsFor(lang: Lang): Promise<Project[]> {
  return (await getCollection('projects', (e) => e.id.startsWith(`${lang}/`))).sort((a, b) => a.data.order - b.data.order);
}

/** Static paths for one language, with the translation and the next project resolved. */
export async function caseStudyPaths(lang: Lang) {
  const mine = await projectsFor(lang);
  const other = await projectsFor(lang === 'en' ? 'es' : 'en');
  return mine.map((entry, i) => ({
    params: { slug: entry.data.urlSlug },
    props: {
      entry,
      next: mine[(i + 1) % mine.length],
      altSlug: other.find((o) => o.data.key === entry.data.key)?.data.urlSlug ?? entry.data.urlSlug,
    },
  }));
}
