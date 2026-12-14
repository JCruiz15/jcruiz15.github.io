/**
 * Global facts about the site and its owner.
 * Values marked TODO are open items from the design plan: fill them in before launch.
 */
export const SITE = {
  url: 'https://jcruiz15.github.io',
  name: 'Juan Carlos Ruiz',
  shortName: 'JC',
  fullName: 'Juan Carlos Ruiz Ruiz',
  email: 'juancaruru@gmail.com',
  github: 'https://github.com/JCruiz15',
  linkedin: 'https://www.linkedin.com/in/juanca-ruiz',
  company: 'Ágora Datalab',
  alumniOf: 'Universidad de Málaga',
  tapbreak: {
    // TODO: public demo URL and repository (leave '' to hide the button).
    demo: 'https://tapbreak.web.app/',
    repo: '',
  },
} as const;
