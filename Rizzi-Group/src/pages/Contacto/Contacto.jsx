import styles from './Contacto.module.scss';
import Logo from '../../components/Imagenes/Logos/Logo_Rizzi_Color_Header.png';
import SocialLinks from '../../components/SocialLinks/SocialLinks';
import { contact, site } from '../../data/site';
import { team, buildWhatsAppUrl } from '../../data/team';
import { home } from '../../data/home';
import { useLang } from '../../i18n/LanguageContext';

export default function Contacto({ embedded = false }) {
  const { lang, t } = useLang();
  const { contactoSection } = home[lang];
  const [angela] = team;
  const Titulo = embedded ? 'h2' : 'h1';
  const Subtitulo = embedded ? 'h3' : 'h2';

  return (
    <section className={styles.contacto} aria-labelledby="contacto-titulo">
      <div className={styles.container}>
        <Titulo id="contacto-titulo" className={styles.tituloPrincipal}>
          {contactoSection.title}
        </Titulo>
        <div className={styles.mainGrid}>
          <div className={styles.introCol}>
            <p className={styles.bajada}>{contactoSection.text}</p>
            <div className={styles.acciones}>
              <a href={`mailto:${contact.email}`} className="btn btn--primary">
                {t.contact.email}
              </a>
              {team.map((persona) => {
                const nombre = persona.name.split(' ')[0];
                return (
                  <a
                    key={persona.id}
                    href={buildWhatsAppUrl(persona.whatsapp, t.whatsappMessage(nombre))}
                    className="btn btn--primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.contact.whatsapp(nombre, persona.whatsapp.country)}
                  </a>
                );
              })}
            </div>
          </div>

          <div className={styles.infoCol}>
            <div className={styles.logoContainer}>
              <img src={Logo} alt={site.name} className={styles.logo} />
            </div>

            <div className={styles.perfil}>
              <Subtitulo className={styles.nombre}>{angela.name}</Subtitulo>
              <p className={styles.cargo}>{angela[lang].title}</p>
              <p className={styles.certificaciones}>{angela.certifications}</p>
            </div>

            <address className={styles.datosContacto}>
              <p>{contact.address}</p>
              <p className={styles.telefono}>
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a>
              </p>
              <p className={styles.email}>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </address>

            <SocialLinks
              containerClassName={styles.socialIcons}
              linkClassName={styles.iconCircle}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
