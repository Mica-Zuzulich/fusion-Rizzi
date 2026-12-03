import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp, FaVideo } from 'react-icons/fa';
import styles from './Contacto.module.scss';
import SocialLinks from '../../components/SocialLinks/SocialLinks';
import { contact } from '../../data/site';
import { team, buildWhatsAppUrl } from '../../data/team';
import { home } from '../../data/home';
import { useLang } from '../../i18n/LanguageContext';

export default function Contacto({ embedded = false }) {
  const { lang, t } = useLang();
  const { contactoSection } = home[lang];
  const Titulo = embedded ? 'h2' : 'h1';
  const Subtitulo = embedded ? 'h3' : 'h2';

  const datos = [
    {
      id: 'email',
      Icon: FaEnvelope,
      label: t.contact.email,
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      id: 'phone',
      Icon: FaPhoneAlt,
      label: t.contact.phone,
      value: contact.phone,
      href: `tel:${contact.phone.replace(/[^+\d]/g, '')}`,
    },
    { id: 'address', Icon: FaMapMarkerAlt, label: t.contact.address, value: contact.address },
  ];

  return (
    <section
      className={`${styles.contacto} ${embedded ? styles.embebido : ''}`}
      aria-labelledby="contacto-titulo"
    >
      <div className={styles.container}>
        <header className={styles.cabecera}>
          <span className={styles.eyebrow}>{t.contact.eyebrow}</span>
          <Titulo id="contacto-titulo" className={styles.titulo}>
            {contactoSection.title}
          </Titulo>
          <p>{contactoSection.text}</p>
        </header>

        <div className={styles.grid}>
          <div className={styles.datos}>
            {datos.map(({ id, Icon, label, value, href }) => {
              const contenido = (
                <>
                  <span className={styles.icono} aria-hidden="true">
                    <Icon />
                  </span>
                  <span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </span>
                </>
              );
              return href ? (
                <a key={id} href={href} className={styles.dato}>
                  {contenido}
                </a>
              ) : (
                <div key={id} className={styles.dato}>
                  {contenido}
                </div>
              );
            })}
            <SocialLinks containerClassName={styles.redes} linkClassName={styles.iconCircle} />
          </div>

          <div className={styles.equipo}>
            <Subtitulo className={styles.equipoTitulo}>{t.contact.teamTitle}</Subtitulo>
            <ul>
              {team.map((persona) => {
                const nombre = persona.name.split(' ')[0];
                const { role } = persona[lang];
                return (
                  <li key={persona.id} className={styles.persona}>
                    <img src={persona.image} alt="" className={styles.avatar} loading="lazy" />
                    <div className={styles.personaInfo}>
                      <strong>{persona.name}</strong>
                      <span>{role}</span>
                    </div>
                    <div className={styles.acciones}>
                      <a
                        href={buildWhatsAppUrl(persona.whatsapp, t.whatsappMessage(nombre))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.accionWa}
                        aria-label={`${t.contact.whatsapp} ${persona.name} (${persona.whatsapp.country})`}
                      >
                        <FaWhatsapp aria-hidden="true" /> {persona.whatsapp.country}
                      </a>
                      <a
                        href={persona.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.accionZoom}
                        aria-label={`${t.contact.book} - ${persona.name}`}
                      >
                        <FaVideo aria-hidden="true" /> Zoom
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
