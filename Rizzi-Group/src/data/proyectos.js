export const proyectosIntro = {
  es: {
    title: ['Comenzá una experiencia', 'internacional.'],
    text: 'Rizzi Group cuenta con una amplia variedad de propiedades y proyectos en diversas partes del mundo.',
    closing: 'Creá tu futuro.',
  },
  en: {
    title: ['Start an international', 'experience.'],
    text: 'Rizzi Group offers a wide variety of properties and projects in different parts of the world.',
    closing: 'Build your future.',
  },
};

const lorem =
  'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.';

// `className` apunta a la clase de imagen de fondo definida en Proyectos.module.scss.
export const proyectos = [
  {
    id: 'orlando',
    className: 'miami',
    es: { place: 'Orlando, Florida', title: 'Resort de lujo en Orlando', text: lorem },
    en: { place: 'Orlando, Florida', title: 'Luxury resort in Orlando', text: lorem },
  },
  {
    id: 'panama',
    className: 'panama',
    es: {
      place: 'Ciudad de Panamá',
      title: 'Ciudad de Panamá',
      text: 'Inversiones seguras y rentables en un mercado en crecimiento, con beneficios fiscales para extranjeros.',
    },
    en: {
      place: 'Panama City',
      title: 'Panama City',
      text: 'Safe, profitable investments in a growing market, with tax benefits for foreign investors.',
    },
  },
  {
    id: 'lisboa',
    className: 'lisboa',
    es: {
      place: 'Lisboa, Portugal',
      title: 'Lisboa, Portugal',
      text: 'Una ciudad de oportunidades, estilo y cultura. Invertí en uno de los destinos más atractivos de Europa.',
    },
    en: {
      place: 'Lisbon, Portugal',
      title: 'Lisbon, Portugal',
      text: 'A city of opportunity, style and culture. Invest in one of the most attractive destinations in Europe.',
    },
  },
];
