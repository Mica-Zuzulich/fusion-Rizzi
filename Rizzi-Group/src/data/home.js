import casaImg from '../components/Imagenes/Img/casaImg.webp';
import mundiImg from '../components/Imagenes/Img/mundi.webp';
import inversionesImg from '../components/Imagenes/Img/imgInversiones.webp';
import aboutImg from '../components/Imagenes/Img/About_Imagen1.webp';

const loremInversiones =
  'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exercitation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan.';

export const images = { casaImg, mundiImg, inversionesImg, aboutImg };

export const home = {
  es: {
    hero: { title: 'Grupo Inmobiliario', logoAlt: 'Rizzi Group' },
    intro: {
      titleStart: 'La forma más',
      highlight: 'flexible',
      titleEnd: 'de invertir.',
      text: 'Con sus más de 25 años de experiencia a una propuesta innovadora que revoluciona la forma de acceder a una propiedad en Estados Unidos. Con un esquema mucho más dinámico y flexible, pensado especialmente para las familias latinoamericanas, se abre la puerta a un estilo de vida global, con beneficios que van más allá de la compra tradicional de bienes raíces. Rizzi Group te invita ¡Vive la experiencia!',
      cta: 'Contáctanos',
      imageAlt: 'Casa moderna en Estados Unidos',
    },
    introProyectos: {
      title: 'Introducción a proyectos',
      text: 'Con sus más de 25 años de experiencia, Rizzi Group presenta una propuesta innovadora que revoluciona la forma de acceder a una propiedad en Estados Unidos. Con un esquema mucho más dinámico y flexible, pensado especialmente para las familias latinoamericanas, se abre la puerta a un estilo de vida global, con beneficios que van más allá de la compra tradicional de bienes raíces. Grupo Rizzi te invita: ¡Vive la experiencia!',
      cta: 'Contáctanos',
      imageAlt: 'Mapamundi que representa propiedades en distintos países',
    },
    inversiones: {
      titleStart: 'Inversiones a nivel',
      highlight: 'Internacional',
      text: loremInversiones,
      cta: 'Contáctanos',
      imageAlt: 'Vista de una propiedad de inversión internacional',
    },
    porqueElegirnos: {
      title: '¿Por qué elegirnos?',
      items: [
        'Más de 25 años de experiencia profesional',
        'Acompañamiento personalizado y humano',
        'Enfoque estratégico orientado a resultados',
        'Compromiso, confianza y profesionalismo',
      ],
    },
    sobreAngela: {
      title: 'Sobre Angela',
      text: 'Con más de 25 años de experiencia, Angela ha acompañado a personas y organizaciones en procesos de crecimiento, transformación y toma de decisiones estratégicas, siempre con una mirada humana y profesional.',
      cta: 'Conocé más',
      badge: { value: '25+', label: 'años de experiencia' },
      imageAlt: 'Angela Rizzi, líder de Rizzi Group',
    },
    contactoSection: {
      title: 'Contáctanos',
      text: 'Te asesoramos en cada paso del proceso para que tu inversión sea segura y personalizada.',
    },
  },
  en: {
    hero: { title: 'Real Estate Group', logoAlt: 'Rizzi Group' },
    intro: {
      titleStart: 'The most',
      highlight: 'flexible',
      titleEnd: 'way to invest.',
      text: 'With over 25 years of experience, Rizzi Group brings an innovative proposal that changes how you access property in the United States. With a far more dynamic and flexible scheme, designed especially for Latin American families, it opens the door to a global lifestyle, with benefits that go beyond the traditional purchase of real estate. Rizzi Group invites you: live the experience!',
      cta: 'Contact us',
      imageAlt: 'Modern house in the United States',
    },
    introProyectos: {
      title: 'Introduction to projects',
      text: 'With over 25 years of experience, Rizzi Group presents an innovative proposal that changes how you access property in the United States. With a far more dynamic and flexible scheme, designed especially for Latin American families, it opens the door to a global lifestyle, with benefits that go beyond the traditional purchase of real estate. Rizzi Group invites you: live the experience!',
      cta: 'Contact us',
      imageAlt: 'World map representing properties in different countries',
    },
    inversiones: {
      titleStart: 'Investments at an',
      highlight: 'International',
      titleEnd: 'level',
      text: loremInversiones,
      cta: 'Contact us',
      imageAlt: 'View of an international investment property',
    },
    porqueElegirnos: {
      title: 'Why choose us?',
      items: [
        'Over 25 years of professional experience',
        'Personalized, human support',
        'Strategic, results-oriented approach',
        'Commitment, trust and professionalism',
      ],
    },
    sobreAngela: {
      title: 'About Angela',
      text: 'With over 25 years of experience, Angela has supported individuals and organizations through growth, transformation and strategic decision-making, always with a human and professional outlook.',
      cta: 'Learn more',
      badge: { value: '25+', label: 'years of experience' },
      imageAlt: 'Angela Rizzi, leader of Rizzi Group',
    },
    contactoSection: {
      title: 'Contact us',
      text: 'We advise you at every step of the process so your investment is safe and tailored to you.',
    },
  },
};
