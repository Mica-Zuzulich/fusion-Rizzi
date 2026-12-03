import { Link } from 'react-router-dom';
import styles from './Proyectos.module.scss';
import { proyectos, proyectosIntro } from '../../data/proyectos';
import { useLang } from '../../i18n/LanguageContext';

export default function ProyectosCards() {
  const { lang, t } = useLang();

  return (
    <>
      <section className={styles.proyectos} aria-label={t.nav.projects}>
        <div className={styles.grid}>
          {proyectos.map(({ id, className, ...textos }) => {
            const { place, title, text } = textos[lang];
            return (
              <article key={id} className={styles.card}>
                <div className={`${styles.imagen} ${styles[className]}`} aria-hidden="true" />
                <div className={styles.cuerpo}>
                  <span className={styles.lugar}>{place}</span>
                  <h2>{title}</h2>
                  {text && <p>{text}</p>}
                  <Link to="/contacto" className="btn btn--ghost">
                    {t.projects.more}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.cierre}>
        <h2>{proyectosIntro[lang].closing}</h2>
        <Link to="/contacto" className="btn btn--accent">
          {t.projects.cta}
        </Link>
      </section>
    </>
  );
}
