// Textos de interfaz (navegación, botones, accesibilidad) en cada idioma.
export const ui = {
  es: {
    meta: {
      title: 'Rizzi Group | Grupo Inmobiliario e inversiones internacionales',
      description:
        'Rizzi Group: más de 25 años asesorando inversiones inmobiliarias en Estados Unidos y el mundo, con acompañamiento personalizado y bilingüe.',
    },
    nav: { home: 'Home', projects: 'Proyectos', about: 'Sobre Nosotros', contact: 'Contacto' },
    skipLink: 'Saltar al contenido',
    mainNav: 'Principal',
    homeAria: 'Rizzi Group - Inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    langLabel: 'Idioma',
    whatsappAria: 'Contactar por WhatsApp',
    whatsappMessage: (name) => `Hola, me gustaría hablar con ${name} de Rizzi Group`,
    contact: {
      email: 'Escribinos por email',
      whatsapp: (name, country) => `WhatsApp con ${name} (${country})`,
    },
    testimonials: {
      title: 'Lo que dicen nuestros clientes',
      eyebrow: 'Testimonios',
      stars: 'Cinco estrellas',
    },
    team: { eyebrow: 'El equipo' },
    projects: { more: 'Saber más' },
    noscript: 'Esta página necesita JavaScript para funcionar.',
  },
  en: {
    meta: {
      title: 'Rizzi Group | Real Estate Group & International Investments',
      description:
        'Rizzi Group: over 25 years advising on real estate investments in the United States and around the world, with personalized, bilingual support.',
    },
    nav: { home: 'Home', projects: 'Projects', about: 'About Us', contact: 'Contact' },
    skipLink: 'Skip to content',
    mainNav: 'Main',
    homeAria: 'Rizzi Group - Home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    langLabel: 'Language',
    whatsappAria: 'Contact us on WhatsApp',
    whatsappMessage: (name) => `Hello, I would like to talk to ${name} from Rizzi Group`,
    contact: {
      email: 'Email us',
      whatsapp: (name, country) => `WhatsApp ${name} (${country})`,
    },
    testimonials: { title: 'What our clients say', eyebrow: 'Testimonials', stars: 'Five stars' },
    team: { eyebrow: 'The team' },
    projects: { more: 'Learn more' },
    noscript: 'This site requires JavaScript to work.',
  },
};
