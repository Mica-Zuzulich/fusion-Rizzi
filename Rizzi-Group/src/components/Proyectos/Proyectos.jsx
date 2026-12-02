import styles from './Proyectos.module.scss';
import { proyectosIntro } from '../../data/proyectos';
import { useLang } from '../../i18n/LanguageContext';

export default function ProyectosIntro() {
  const { lang } = useLang();
  const { title, text } = proyectosIntro[lang];
  const [linea1, linea2] = title;

  return (
    <section className={styles.intro}>
      <h1>
        {linea1} <br /> {linea2}
      </h1>
      <p>{text}</p>
    </section>
  );
}
