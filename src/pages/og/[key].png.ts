import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { ogCard, png } from '../../og';
import { t, type Lang } from '../../i18n';
import { SITE } from '../../site';

export const getStaticPaths: GetStaticPaths = async () => {
  const projects = await getCollection('projects');
  const home = (['en', 'es'] as Lang[]).map((lang) => ({
    params: { key: `home-${lang}` },
    props: {
      eyebrow: t(lang).hero.eyebrow,
      title: SITE.name,
      sub: t(lang).hero.lead,
      footer: 'jcruiz15.github.io',
    },
  }));
  const pages = projects.map((p) => {
    const lang = p.id.split('/')[0] as Lang;
    return {
      params: { key: `${lang}-${p.data.key}` },
      props: {
        eyebrow: `${p.data.label} · ${t(lang).case.caseStudy}`,
        title: p.data.title,
        sub: p.data.summary,
        footer: SITE.name,
      },
    };
  });
  return [...home, ...pages, { params: { key: 'home' }, props: home[0].props }];
};

export const GET: APIRoute = async ({ props }) => {
  const body = await png(ogCard(props as Parameters<typeof ogCard>[0]), 1200, 630);
  return new Response(new Uint8Array(body), { headers: { 'Content-Type': 'image/png' } });
};
