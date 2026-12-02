import { Link } from 'react-router-dom';
import styles from './Inversiones.module.scss';
import { home, images } from '../../data/home';
import { useLang } from '../../i18n/LanguageContext';

export default function Inversiones() {
  const { lang } = useLang();
  const { inversiones } = home[lang];

  return (
    <section className={styles.inversiones}>
      <div className={styles.contenedor}>
        <div className={styles.texto}>
          <h2>
            {inversiones.titleStart} <span>{inversiones.highlight}</span>
            {inversiones.titleEnd ? ` ${inversiones.titleEnd}` : ''}
          </h2>
          <p>{inversiones.text}</p>
          <Link to="/contacto" className="btn btn--primary">
            {inversiones.cta}
          </Link>
        </div>
        <div className={styles.imagen}>
          <img
            className={styles.imgInversiones}
            src={images.inversionesImg}
            alt={inversiones.imageAlt}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
