import styles from './Testimonios.module.scss';
import { testimonios } from '../../data/testimonios';
import { useLang } from '../../i18n/LanguageContext';

const initials = (name) =>
  name
    .split(' ')
    .map((parte) => parte[0])
    .slice(0, 2)
    .join('');

export default function Testimonios() {
  const { lang, t } = useLang();

  return (
    <section className={styles.seccion} aria-labelledby="testimonios-titulo">
      <div className={styles.cabecera}>
        <span className={styles.eyebrow}>{t.testimonials.eyebrow}</span>
        <h2 id="testimonios-titulo">{t.testimonials.title}</h2>
      </div>

      <div className={styles.grid}>
        {testimonios.map(({ id, name, ...textos }) => {
          const { text, location } = textos[lang];
          return (
            <figure key={id} className={styles.card}>
              <span className={styles.comillas} aria-hidden="true">
                “
              </span>
              <div className={styles.estrellas} role="img" aria-label={t.testimonials.stars}>
                ★★★★★
              </div>
              <blockquote>{text}</blockquote>
              <figcaption>
                <span className={styles.avatar} aria-hidden="true">
                  {initials(name)}
                </span>
                <span>
                  <strong>{name}</strong>
                  <small>{location}</small>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
