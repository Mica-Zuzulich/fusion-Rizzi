import angelaImg from '../components/Imagenes/Img/Home_Imagen3.webp';
import adrianImg from '../components/Imagenes/Img/adrian1.webp';
import karolImg from '../components/Imagenes/Img/Karol1.jpeg';

// `whatsapp.number`: número internacional sin "+" ni espacios.
export const team = [
  {
    id: 'angela',
    name: 'Angela Rizzi',
    certifications: 'GRI, CRS, TRC, REO Certified',
    image: angelaImg,
    whatsapp: { number: '17868539853', country: 'USA' },
    bookingUrl: 'https://cal.com/rizzi-group/asesoria-con-angela-rizzi',
    es: {
      role: 'Nuestra Líder',
      title: 'Broker Associate',
      imageAlt: 'Retrato de Angela Rizzi, líder de Rizzi Group',
      bio: [
        'Angela Rizzi es una broker asociada con más de 24 años de experiencia asesorando inversionistas y dueños de casa a alcanzar su sueño. Rizzi trabajó como asesor financiero en New York Life Insurance Company, además de gestionar sus propias galerías de arte y sus inversiones en real estate.',
        'Es una súperhost de Airbnb y con su equipo seleccionan proyectos estudiados y analizados en donde ganen todos escogiendo así flexibilidad, retorno, comodidad e inversiones fáciles y seguras así como este resort en Orlando que permite a todos tener un título de propiedad.',
      ],
      bookingLabel: 'Asesorate con ella vía Zoom',
    },
    en: {
      role: 'Our Leader',
      title: 'Broker Associate',
      imageAlt: 'Portrait of Angela Rizzi, leader of Rizzi Group',
      bio: [
        'Angela Rizzi is an associate broker with more than 24 years of experience helping investors and homeowners reach their dream. She worked as a financial advisor at New York Life Insurance Company, and also runs her own art galleries and real estate investments.',
        'She is an Airbnb superhost, and with her team she selects carefully studied and analyzed projects where everyone wins, choosing flexibility, return, comfort and easy, safe investments, such as this resort in Orlando that lets everyone hold a property title.',
      ],
      bookingLabel: 'Book a Zoom consultation with her',
    },
  },
  {
    id: 'adrian',
    name: 'Adrian López',
    image: adrianImg,
    whatsapp: { number: '5491136751180', country: 'ARG' },
    bookingUrl: 'https://cal.com/rizzi-group/asesoria-con-adrian-rizzi',
    es: {
      role: 'Vendedor/Asesor',
      imageAlt: 'Retrato de Adrian López, asesor de Rizzi Group en Argentina',
      bio: [
        'Adrián López, desde Argentina, aporta al equipo su experiencia en ventas y asesoramiento en desarrollo de ideas. Con años de experiencia en diversos sectores, hoy se suma a Rizzi Group para ser ese enlace local en Argentina, entendiendo como pocos las dificultades de la inversión en el extranjero y la necesidad de proteger el ahorro en una economía siempre cambiante.',
      ],
      bookingLabel: 'Asesorate con él vía Zoom',
    },
    en: {
      role: 'Sales / Advisor',
      imageAlt: 'Portrait of Adrian López, Rizzi Group advisor in Argentina',
      bio: [
        'Adrián López, from Argentina, brings to the team his experience in sales and advice on developing ideas. With years of experience across different sectors, he now joins Rizzi Group as the local link in Argentina, understanding like few others the difficulties of investing abroad and the need to protect savings in an ever-changing economy.',
      ],
      bookingLabel: 'Book a Zoom consultation with him',
    },
  },
  {
    id: 'karol',
    name: 'Karol Diaz',
    image: karolImg,
    whatsapp: { number: '17373981483', country: 'USA' },
    bookingUrl: 'https://cal.com/rizzi-group/asesoria-con-karol-rizzi',
    es: {
      role: 'Atención al cliente',
      imageAlt: 'Retrato de Karol Diaz, atención al cliente de Rizzi Group',
      bio: [
        'Desde Austin Texas, Karol se suma al equipo de Rizzi como vendedora, emprendedora y experta en atención al cliente, con amplia experiencia en el campo.',
      ],
      bookingLabel: 'Asesorate con ella vía Zoom',
    },
    en: {
      role: 'Customer service',
      imageAlt: 'Portrait of Karol Diaz, Rizzi Group customer service',
      bio: [
        'From Austin, Texas, Karol joins the Rizzi team as a salesperson, entrepreneur and customer service expert, with extensive experience in the field.',
      ],
      bookingLabel: 'Book a Zoom consultation with her',
    },
  },
];

export const buildWhatsAppUrl = ({ number }, message) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
