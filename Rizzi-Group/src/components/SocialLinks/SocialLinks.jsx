import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { socialLinks } from '../../data/site';

const icons = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  twitter: FaXTwitter,
  youtube: FaYoutube,
};

// Solo muestra las redes que tienen URL configurada en data/site.js
export default function SocialLinks({ containerClassName, linkClassName }) {
  const visibles = socialLinks.filter((red) => red.url);
  if (visibles.length === 0) return null;

  return (
    <div className={containerClassName}>
      {visibles.map(({ id, label, url }) => {
        const Icon = icons[id];
        return (
          <a
            key={id}
            href={url}
            className={linkClassName}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
