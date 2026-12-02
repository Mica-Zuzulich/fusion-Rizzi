import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import { AppRouter } from './router/AppRouter';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import { useLang } from './i18n/LanguageContext';

export default function App() {
  const { t } = useLang();

  return (
    <>
      <a href="#contenido" className="skip-link">
        {t.skipLink}
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="contenido">
        <AppRouter />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
