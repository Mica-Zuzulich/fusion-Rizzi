import styles from './PorqueElegirnos.module.scss';
import Tick from '../Imagenes/Íconos/Home_IconoTick.png';
import { home } from '../../data/home';
import { useLang } from '../../i18n/LanguageContext';

export default function PorqueElegirnos() {
  const { lang } = useLang();
  const { porqueElegirnos } = home[lang];

  return (
    <section className={styles.porque}>
      <div className={styles.contenedor}>
        <div className={styles.texto}>
          <h2>{porqueElegirnos.title}</h2>
          <ul>
            {porqueElegirnos.items.map((item) => (
              <li key={item}>
                <img src={Tick} alt="" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
