import cert1 from '../components/Imagenes/Logos/logo1.png';
import cert2 from '../components/Imagenes/Logos/logo2.png';
import cert3 from '../components/Imagenes/Logos/logo3.png';
import cert4 from '../components/Imagenes/Logos/logo4.png';
import cert5 from '../components/Imagenes/Logos/logo5.png';
import cert6 from '../components/Imagenes/Logos/logo6.png';
import cert7 from '../components/Imagenes/Logos/logo7.webp';
import cert8 from '../components/Imagenes/Logos/logo8.png';
import premio1 from '../components/Imagenes/Logos/Logo_Premios1.webp';
import premio2 from '../components/Imagenes/Logos/Logo_Premios2.webp';
import premio3 from '../components/Imagenes/Logos/Logo_Premios3.jpeg';
import premio4 from '../components/Imagenes/Logos/Logo_Premios4.png';
import premio5 from '../components/Imagenes/Logos/Logo_Premios5.png';
import premio6 from '../components/Imagenes/Logos/Logo_Premios6.webp';

export const banner = {
  es: {
    title: ['Nuestro Equipo', 'de trabajo.'],
    text: 'Rizzi y su equipo multidisciplinario van desde abogados, contadores y sus asesores todos bilingües y desde diferentes puntos adentro y afuera de USA para asegurar que todo interesado es atendido de manera personal y por un equipo orientado al buen servicio.',
  },
  en: {
    title: ['Our Team', 'at work.'],
    text: 'Rizzi and her multidisciplinary team, from lawyers and accountants to advisors, are all bilingual and based in different places inside and outside the USA, to make sure every interested client is served personally by a team focused on great service.',
  },
};

export const visionMision = {
  es: [
    {
      id: 'vision',
      title: 'Nuestra Visión.',
      text: 'En Rizzi Group, nos consideramos líderes indiscutibles en el mercado inmobiliario, con más de 25 años de experiencia y dedicación inquebrantables. Nuestra visión es impactar positivamente la vida de nuestros clientes, ofreciendo soluciones a medida y un servicio excepcional que trasciende las expectativas convencionales. Nos comprometemos a ser la opción preferida de quienes buscan resultados confiables y asesoramiento experto para hacer realidad sus sueños inmobiliarios, tanto a nivel nacional como internacional.',
    },
    {
      id: 'mision',
      title: 'Nuestra Misión.',
      text: 'Nuestra misión, como Rizzi Group, es simple pero contundente: ayudar a las personas a encontrar el hogar perfecto y a realizar inversiones inmobiliarias sólidas, guiados por nuestra experiencia, integridad y pasión por el servicio al cliente. Nos esforzamos por establecer relaciones de confianza a largo plazo con cada cliente, brindando asesoramiento experto, transparencia en todas las transacciones y un compromiso inquebrantable con su satisfacción. A través de un enfoque profesional y centrado en el cliente, buscamos no solo cumplir, sino superar constantemente sus expectativas, elevando así el estándar de excelencia en el sector inmobiliario a nivel nacional e internacional.',
    },
  ],
  en: [
    {
      id: 'vision',
      title: 'Our Vision.',
      text: 'At Rizzi Group, we consider ourselves undisputed leaders in the real estate market, with over 25 years of unwavering experience and dedication. Our vision is to positively impact our clients’ lives, offering tailored solutions and exceptional service that goes beyond conventional expectations. We are committed to being the preferred choice for those seeking reliable results and expert advice to make their real estate dreams come true, both nationally and internationally.',
    },
    {
      id: 'mision',
      title: 'Our Mission.',
      text: 'Our mission at Rizzi Group is simple but powerful: to help people find the perfect home and make sound real estate investments, guided by our experience, integrity and passion for customer service. We strive to build long-term relationships of trust with every client, providing expert advice, transparency in every transaction and an unwavering commitment to their satisfaction. Through a professional, client-centered approach, we aim not only to meet but constantly exceed their expectations, raising the standard of excellence in the real estate sector nationally and internationally.',
    },
  ],
};

export const certificaciones = {
  logos: [
    { src: cert1, alt: 'REO Certified' },
    { src: cert2, alt: 'CRI Certificate' },
    { src: cert3, alt: 'TRC Certified' },
    { src: cert4, alt: 'CRS Certified' },
    { src: cert5, alt: 'National Association of Realtors' },
    { src: cert6, alt: 'Staying Course Certified' },
    { src: cert7, alt: 'IFREC Real Estate Schools' },
    { src: cert8, alt: 'IFREC Real Estate Schools' },
  ],
  es: {
    title: 'Certificaciones',
    items: [
      'Especialista global en bienes raíces.',
      'Asesora de estrategia de precios.',
      'Especialista en ventas cortas.',
      'Certificación comercial y de inversión.',
      'Miembro activo de la Academia de Inversionistas de Raúl Luna.',
      'Especialista en alquileres a corto plazo Airbnb y Vrbo en Key Biscayne y Colombia.',
      'MasterMind World Tony Robbins.',
      'Miembro activo de Rotary International.',
    ],
  },
  en: {
    title: 'Certifications',
    items: [
      'Global real estate specialist.',
      'Pricing strategy advisor.',
      'Short sales specialist.',
      'Commercial and investment certification.',
      'Active member of Raúl Luna’s Investors Academy.',
      'Short-term rental specialist (Airbnb and Vrbo) in Key Biscayne and Colombia.',
      'Tony Robbins MasterMind World.',
      'Active member of Rotary International.',
    ],
  },
};

export const premios = {
  es: { title: 'Premios y Honores', alt: (n) => `Premio o reconocimiento ${n}` },
  en: { title: 'Awards & Honors', alt: (n) => `Award or recognition ${n}` },
  logos: [premio1, premio2, premio3, premio4, premio5, premio6],
};
