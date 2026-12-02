import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import styles from './Navbar.module.scss';
import Logo from '../Imagenes/Logos/Logo_Rizzi_Color_Header.png';
import SocialLinks from '../SocialLinks/SocialLinks';
import { navLinks } from '../../data/navigation';
import { LANGS, useLang } from '../../i18n/LanguageContext';

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { lang, setLang, t } = useLang();

  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <Link to="/" className={styles.logo}>
          <img src={Logo} alt={t.homeAria} className={styles.logoImg} />
        </Link>

        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setMenuAbierto((abierto) => !abierto)}
          aria-label={menuAbierto ? t.closeMenu : t.openMenu}
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
        >
          ☰
        </button>

        <nav
          id="menu-principal"
          aria-label={t.mainNav}
          className={`${styles.nav} ${menuAbierto ? styles.navVisible : ''}`}
        >
          {navLinks.map(({ to, key }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.activo}` : styles.link
              }
              onClick={() => setMenuAbierto(false)}
            >
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>

        <div className={styles.derecha}>
          <div className={styles.idiomas} role="group" aria-label={t.langLabel}>
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                className={`${styles.idioma} ${lang === code ? styles.idiomaActivo : ''}`}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <SocialLinks containerClassName={styles.redes} linkClassName={styles.iconoRed} />
        </div>
      </div>
    </header>
  );
}
