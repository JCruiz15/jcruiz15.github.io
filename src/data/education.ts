import type { Lang } from '../i18n';

export const education: Record<Lang, { degree: string; school?: string; years: string; note?: string }[]> = {
  en: [
    {
      degree: 'Master’s in Software Engineering and Artificial Intelligence',
      school: 'Universidad de Málaga',
      years: '2023–2024',
    },
    {
      degree: 'Degree in Health Engineering',
      school: 'Universidad de Málaga',
      years: '2019–2023',
    },
    {
      degree: 'English C1 certificate',
      years: '2018',
    },
  ],
  es: [
    {
      degree: 'Máster en Ingeniería del Software e Inteligencia Artificial',
      school: 'Universidad de Málaga',
      years: '2023–2024',
    },
    {
      degree: 'Grado en Ingeniería de la Salud',
      school: 'Universidad de Málaga',
      years: '2019–2023',
    },
    {
      degree: 'Certificado de inglés C1',
      years: '2018',
    },
  ],
};
