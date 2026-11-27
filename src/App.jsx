import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import { LangProvider, useLang } from './i18n';
import { ScrollTrigger } from './lib/gsap';
import Home from './pages/Home';
import DownloadPage from './pages/DownloadPage';
import VersionsPage from './pages/VersionsPage';

// Text lengths differ between Greek and English, so pinned sections are measured again.
function RefreshOnLanguage() {
  const { lang } = useLang();
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);
  return null;
}

export default function App({ page }) {
  return (
    <LangProvider page={page}>
      <SmoothScroll />
      <RefreshOnLanguage />
      <a className="skip-link" href="#content">Skip to content</a>
      <Header page={page} />
      <div id="content">{page === 'download' ? <DownloadPage /> : page === 'versions' ? <VersionsPage /> : <Home />}</div>
      <Footer />
    </LangProvider>
  );
}
