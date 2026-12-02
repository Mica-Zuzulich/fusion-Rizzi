import styles from './SobreNosotros.module.scss';
import Testimonios from '../../components/Testimonios/Testimonios';
import Contacto from '../Contacto/Contacto';
import { team } from '../../data/team';
import { banner, visionMision, certificaciones, premios } from '../../data/nosotros';
import { useLang } from '../../i18n/LanguageContext';

export default function SobreNosotros() {
  const { lang, t } = useLang();
  const [lineaUno, lineaDos] = banner[lang].title;
  const certTexts = certificaciones[lang];
  const premiosTexts = premios[lang];

  return (
    <>
      <section className={styles.banner}>
        <div className={styles.bannerContenido}>
          <span className={styles.eyebrow}>{t.team.eyebrow}</span>
          <h1>
            {lineaUno} <br />
            {lineaDos}
          </h1>
          <p>{banner[lang].text}</p>
        </div>
      </section>

      {team.map((persona, i) => {
        const textos = persona[lang];
        return (
          <section
            key={persona.id}
            className={`${styles.perfil} ${i % 2 === 1 ? styles.invertido : ''}`}
          >
            <div className={styles.perfilContenedor}>
              <div className={styles.foto}>
                <div className={styles.fotoMarco}>
                  <img src={persona.image} alt={textos.imageAlt} loading="lazy" decoding="async" />
                </div>
              </div>
              <div className={styles.perfilTexto}>
                <span className={styles.rol}>{textos.role}</span>
                <h2>{persona.name}</h2>
                {textos.bio.map((parrafo) => (
                  <p key={parrafo.slice(0, 40)}>{parrafo}</p>
                ))}
                <a
                  href={persona.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {textos.bookingLabel}
                </a>
              </div>
            </div>
          </section>
        );
      })}

      <section className={styles.visionMision}>
        <div className={styles.vmGrid}>
          {visionMision[lang].map(({ id, title, text }, i) => (
            <article key={id} className={styles.vmCard}>
              <span className={styles.vmNumero} aria-hidden="true">
                0{i + 1}
              </span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.certificaciones}>
        <div className={styles.certContenedor}>
          <h2>{certTexts.title}</h2>
          <div className={styles.certGrid}>
            <div className={styles.logos}>
              {certificaciones.logos.map(({ src, alt }, i) => (
                <div key={`${src}-${i}`} className={styles.logoItem}>
                  <img src={src} alt={alt} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
            <ul className={styles.lista}>
              {certTexts.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.premios}>
        <h2>{premiosTexts.title}</h2>
        <div className={styles.marquee}>
          <div className={styles.pista}>
            {/* La lista se repite para lograr el scroll infinito; la copia se oculta a lectores de pantalla */}
            {[0, 1].map((copia) =>
              premios.logos.map((src, i) => (
                <div
                  key={`${copia}-${src}`}
                  className={styles.premioItem}
                  aria-hidden={copia === 1 ? 'true' : undefined}
                >
                  <img
                    src={src}
                    alt={copia === 1 ? '' : premiosTexts.alt(i + 1)}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )),
            )}
          </div>
        </div>
      </section>

      <Testimonios />
      <Contacto embedded />
    </>
  );
}
