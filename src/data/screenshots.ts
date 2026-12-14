import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

/** Alt text for the TapBreak screenshots in src/assets/tapbreak/, keyed by file name without extension. */
const ALT: Record<string, Record<Lang, string>> = {
  '1-estadisticas-equipo': {
    en: 'TapBreak team analysis for the Cadete A team: averages such as 5.8 fast breaks and 8.3 points per game, a chart of points per fast break across four games, and sections for context, origin and trained plays.',
    es: 'Análisis de equipo de TapBreak para el Cadete A: medias como 5,8 contraataques y 8,3 puntos por partido, un gráfico de puntos por contraataque en cuatro jornadas y apartados de contexto, origen y situaciones entrenadas.',
  },
  '2-registro-en-directo': {
    en: 'TapBreak live logging during a game, Cadete A 6 – CB Ribera 5 in the first quarter: step 2 of 3 asks how the fast break ends, with optional trained plays (Trailer, Long pass, Cross) and large buttons for a 2-point basket, turnover, miss or foul.',
    es: 'Registro en directo de TapBreak durante un partido, Cadete A 6 – CB Ribera 5 en el primer cuarto: el paso 2 de 3 pregunta cómo acaba el contraataque, con situaciones entrenadas opcionales (Tráiler, Pase largo, Cruce) y botones grandes para canasta de 2, pérdida, fallo o falta.',
  },
  '3-estadisticas': {
    en: 'TapBreak game statistics by origin: fast breaks after steals, defensive rebounds, blocks and other starts with their points per fast break, a bar showing how they ended, and results for each trained play.',
    es: 'Estadísticas del partido en TapBreak por origen: contraataques tras robo, rebote defensivo, tapón y otros inicios con sus puntos por contraataque, una barra con cómo acabaron y los resultados de cada situación entrenada.',
  },
};

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/tapbreak/*.{png,jpg,jpeg,webp}', { eager: true });

/** Up to three real TapBreak screenshots, sorted by file name, with localized alt text. */
export function tapbreakShots(lang: Lang) {
  return Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(0, 3)
    .map(([path, m]) => {
      const name = path.split('/').pop()!.replace(/\.[^.]+$/, '');
      return { src: m.default, alt: ALT[name]?.[lang] ?? '' };
    });
}
