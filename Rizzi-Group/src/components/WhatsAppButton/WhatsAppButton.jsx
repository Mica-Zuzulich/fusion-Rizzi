import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './WhatsAppButton.module.scss';
import { team, buildWhatsAppUrl } from '../../data/team';
import { useLang } from '../../i18n/LanguageContext';

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  return (
    <div className={styles.floating}>
      <button
        type="button"
        className={styles.mainBtn}
        onClick={() => setOpen((abierto) => !abierto)}
        aria-label={t.whatsappAria}
        aria-expanded={open}
      >
        <FaWhatsapp size={28} aria-hidden="true" />
      </button>

      {open && (
        <div className={styles.options}>
          {team.map((persona) => {
            const nombre = persona.name.split(' ')[0];
            return (
              <a
                key={persona.id}
                href={buildWhatsAppUrl(persona.whatsapp, t.whatsappMessage(nombre))}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.option}
              >
                {nombre} ({persona.whatsapp.country})
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
