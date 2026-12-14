import en from './en.json';
import es from './es.json';

export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export type Dict = typeof en;

const dicts: Record<Lang, Dict> = { en, es };

export function t(lang: Lang): Dict {
  return dicts[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'es' : 'en';
}

export function homePath(lang: Lang): string {
  return lang === 'en' ? '/' : '/es/';
}

export function projectPath(lang: Lang, slug: string): string {
  return lang === 'en' ? `/projects/${slug}/` : `/es/proyectos/${slug}/`;
}

export const LOCALE_TAG: Record<Lang, string> = { en: 'en_US', es: 'es_ES' };
