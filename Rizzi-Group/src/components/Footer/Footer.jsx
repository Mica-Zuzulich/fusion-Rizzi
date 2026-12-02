import styles from './Footer.module.scss';
import Logo from '../Imagenes/Logos/Logo_Capital.png';
import { footer } from '../../data/site';
import { useLang } from '../../i18n/LanguageContext';

export default function Footer() {
  const { lang } = useLang();
  const text = footer[lang];

  return (
    <footer className={styles.footer}>
      <p>{text.memberOf}</p>
      <img src={Logo} alt={text.logoAlt} className={styles.logo} loading="lazy" />
    </footer>
  );
}
