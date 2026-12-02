import propiedades from '../components/Imagenes/Íconos/home_inversion_inmobiliaria.png';
import internacional from '../components/Imagenes/Íconos/home_alcance_internacional.png';
import legal from '../components/Imagenes/Íconos/home_asesoramiento_legal.png';
import prestamos from '../components/Imagenes/Íconos/home_prestamos.png';

// Texto de relleno: reemplazar por la descripción real de cada servicio.
const placeholder =
  'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet.';

export const serviciosTitle = { es: 'Nuestros Servicios', en: 'Our Services' };

export const servicios = [
  {
    id: 'propiedades',
    icon: propiedades,
    es: { title: 'Propiedades', text: placeholder },
    en: { title: 'Properties', text: placeholder },
  },
  {
    id: 'internacionales',
    icon: internacional,
    es: { title: 'Inversiones Internacionales', text: placeholder },
    en: { title: 'International Investments', text: placeholder },
  },
  {
    id: 'legal',
    icon: legal,
    es: { title: 'Asesoramiento Legal', text: placeholder },
    en: { title: 'Legal Advice', text: placeholder },
  },
  {
    id: 'prestamos',
    icon: prestamos,
    es: {
      title: 'Préstamos inmobiliarios',
      text: placeholder,
      cta: 'Consulte con nuestro experto de confianza',
    },
    en: {
      title: 'Real estate loans',
      text: placeholder,
      cta: 'Talk to our trusted expert',
    },
  },
];
