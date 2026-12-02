import { Link } from 'react-router-dom';
import styles from './IntroProyectos.module.scss';
import { home, images } from '../../data/home';
import { useLang } from '../../i18n/LanguageContext';

export default function IntroProyectos() {
  const { lang } = useLang();
  const { introProyectos } = home[lang];

  return (
    <section className={styles.introProyectos}>
      <div className={styles.contenedor}>
        <div className={styles.texto}>
          <h2 className={styles.titulo}>{introProyectos.title}</h2>
          <p>{introProyectos.text}</p>
          <Link to="/contacto" className="btn btn--primary">
            {introProyectos.cta}
          </Link>
        </div>
        <div className={styles.imagen}>
          <img
            src={images.mundiImg}
            alt={introProyectos.imageAlt}
            className={styles.casaImg}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
