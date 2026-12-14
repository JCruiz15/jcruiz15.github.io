import type { Lang } from '../i18n';

/** TODO: confirm exact official titles, years and final-project titles. */
export const education: Record<Lang, { degree: string; school: string; years: string; note?: string }[]> = {
  en: [
    {
      degree: 'Master’s in Software Engineering and Artificial Intelligence',
      school: 'Universidad de Málaga',
      years: '[years]',
      note: '[Optional: final project title]',
    },
    {
      degree: 'Degree in Health Engineering',
      school: 'Universidad de Málaga',
      years: '[years]',
      note: '[Optional: final project title]',
    },
    {
      degree: 'English C1 certificate',
      school: '[Issuer]',
      years: '[year]',
    },
  ],
  es: [
    {
      degree: 'Máster en Ingeniería del Software e Inteligencia Artificial',
      school: 'Universidad de Málaga',
      years: '[años]',
      note: '[Opcional: título del TFM]',
    },
    {
      degree: 'Grado en Ingeniería de la Salud',
      school: 'Universidad de Málaga',
      years: '[años]',
      note: '[Opcional: título del TFG]',
    },
    {
      degree: 'Certificado de inglés C1',
      school: '[Entidad]',
      years: '[año]',
    },
  ],
};
