import styles from './Servicios.module.scss';
import { servicios, serviciosTitle } from '../../data/servicios';
import { contact } from '../../data/site';
import { useLang } from '../../i18n/LanguageContext';

export default function Servicios() {
  const { lang } = useLang();

  return (
    <section className={styles.servicios}>
      <h2>{serviciosTitle[lang]}</h2>
      <div className={styles.grid}>
        {servicios.map(({ id, icon, ...textos }) => {
          const { title, text, cta } = textos[lang];
          return (
            <article key={id} className={styles.card}>
              <img src={icon} alt="" aria-hidden="true" className={styles.cardImg} />
              <h3>{title}</h3>
              <p>{text}</p>
              {cta && (
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(title)}`}
                  className="btn btn--primary"
                >
                  {cta}
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
