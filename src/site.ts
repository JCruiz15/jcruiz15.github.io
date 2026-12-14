/**
 * Global facts about the site and its owner.
 * Values marked TODO are open items from the design plan: fill them in before launch.
 */
export const SITE = {
  url: 'https://jcruiz15.github.io',
  name: 'Juan Carlos Ruiz',
  shortName: 'JC',
  fullName: 'Juan Carlos Ruiz Ruiz',
  // TODO: public email address to publish.
  email: 'hello@example.com',
  github: 'https://github.com/JCruiz15',
  // TODO: LinkedIn profile URL.
  linkedin: 'https://www.linkedin.com/',
  company: 'Ágora Datalab',
  alumniOf: 'Universidad de Málaga',
  tapbreak: {
    // TODO: public demo URL and repository (leave '' to hide the button).
    demo: '',
    repo: '',
  },
} as const;
