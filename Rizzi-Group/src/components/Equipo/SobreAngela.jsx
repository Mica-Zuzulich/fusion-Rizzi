import { Link } from 'react-router-dom';
import styles from './SobreAngela.module.scss';
import { home, images } from '../../data/home';
import { useLang } from '../../i18n/LanguageContext';

export default function SobreAngela() {
  const { lang } = useLang();
  const { sobreAngela } = home[lang];

  return (
    <section className={styles.sobreAngela}>
      <div className={styles.contenedor}>
        <div className={styles.imagen}>
          <div className={styles.marco}>
            <img src={images.aboutImg} alt={sobreAngela.imageAlt} loading="lazy" decoding="async" />
          </div>
          <div className={styles.badge}>
            <strong>{sobreAngela.badge.value}</strong>
            <span>{sobreAngela.badge.label}</span>
          </div>
        </div>
        <div className={styles.texto}>
          <h2>{sobreAngela.title}</h2>
          <p>{sobreAngela.text}</p>
          <Link to="/sobre-nosotros" className="btn btn--accent">
            {sobreAngela.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
