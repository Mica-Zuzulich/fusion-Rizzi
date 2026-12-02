import { Link } from 'react-router-dom';
import styles from './Proyectos.module.scss';
import { proyectos, proyectosIntro } from '../../data/proyectos';
import { useLang } from '../../i18n/LanguageContext';

export default function ProyectosCards() {
  const { lang, t } = useLang();

  return (
    <section className={styles.banners} aria-label={t.nav.projects}>
      {proyectos.map(({ id, className, ...textos }) => {
        const { place, title, text } = textos[lang];
        return (
          <article key={id} className={`${styles.banner} ${styles[className]}`}>
            <div className={styles.contentUno}>
              <h2>{place}</h2>
            </div>
            <div className={styles.content}>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className={styles.buttons}>
                <Link to="/contacto" className="btn btn--ghost">
                  {t.projects.more}
                </Link>
              </div>
            </div>
          </article>
        );
      })}

      <div className={styles.creaTuFuturo}>
        <h2>{proyectosIntro[lang].closing}</h2>
      </div>
    </section>
  );
}
