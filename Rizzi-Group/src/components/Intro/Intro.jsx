import { Link } from 'react-router-dom';
import styles from './Intro.module.scss';
import { home, images } from '../../data/home';
import { useLang } from '../../i18n/LanguageContext';

export default function Intro() {
  const { lang } = useLang();
  const { intro } = home[lang];

  return (
    <section className={styles.intro}>
      <div className={styles.contenedor}>
        <div className={styles.imagen}>
          <img
            src={images.casaImg}
            alt={intro.imageAlt}
            className={styles.casaImg}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className={styles.texto}>
          <h2 className={styles.titulo}>
            {intro.titleStart} <span className={styles.flexible}>{intro.highlight}</span>{' '}
            {intro.titleEnd}
          </h2>
          <p>{intro.text}</p>
          <Link to="/contacto" className="btn btn--primary">
            {intro.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
