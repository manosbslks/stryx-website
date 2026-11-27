import { useEffect, useState } from 'react';
import { useLang } from '../i18n';

// On the home page the header sits clear over the title screen and gets its own
// background once the page moves.
export default function Header({ page }) {
  const { lang, setLang, t } = useLang();
  const base = page === 'home' ? '' : '/';
  const [clear, setClear] = useState(page === 'home');

  useEffect(() => {
    if (page !== 'home') return undefined;
    const check = () => setClear(window.scrollY < 24);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [page]);

  return (
    <header className={`site-header${clear ? ' is-clear' : ''}`}>
      <div className="site-header__inner">
        <a className="brand" href="/" aria-label={t('nav.home')}>
          <img src="/logo-64.png" alt="" width="30" height="30" />
          <span>Astryx</span>
        </a>

        <nav className="site-nav" aria-label="Astryx">
          <a href={`${base}#features`}>{t('nav.features')}</a>
          <a href={`${base}#mods`}>{t('nav.mods')}</a>
          <a href={`${base}#free`}>{t('nav.free')}</a>
          <a href={`${base}#feedback`}>{t('nav.feedback')}</a>
          <a
            className={page === 'versions' ? 'is-current' : undefined}
            href="/versions/"
            aria-current={page === 'versions' ? 'page' : undefined}
          >
            {t('nav.versions')}
          </a>
          <a
            className={`tab-download${page === 'download' ? ' is-current' : ''}`}
            href="/download/"
            aria-current={page === 'download' ? 'page' : undefined}
          >
            {t('nav.download')}
          </a>
        </nav>

        <div className="lang-switch" role="group" aria-label={t('nav.language')}>
          {['el', 'en'].map(code => (
            <button
              key={code}
              type="button"
              lang={code}
              className={lang === code ? 'is-on' : ''}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
            >
              {code === 'el' ? 'ΕΛ' : 'EN'}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
