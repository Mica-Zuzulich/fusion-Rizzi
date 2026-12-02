import styles from './Hero.module.scss';
import Logo from '../Imagenes/Logos/Logo_Blanco_Home.png';
import { home } from '../../data/home';
import { useLang } from '../../i18n/LanguageContext';

export default function Hero() {
  const { lang } = useLang();
  const { hero } = home[lang];

  return (
    <section className={styles.hero}>
      <div className={styles.covertor}></div>
      <div className={styles.texto}>
        <div className={styles.logo}>
          <img src={Logo} alt={hero.logoAlt} className={styles.logoHero} />
        </div>
        <h1>{hero.title}</h1>
      </div>
    </section>
  );
}
