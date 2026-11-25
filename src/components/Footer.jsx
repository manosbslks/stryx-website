import { DISCORD, DOWNLOAD } from '../config';
import { useLang } from '../i18n';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <img src="/logo-64.png" alt="" width="44" height="44" loading="lazy" />
          <div>
            <p className="site-footer__name">Astryx {DOWNLOAD.version}</p>
            <p>{t('footer.made')}</p>
          </div>
        </div>
        <nav className="site-footer__links" aria-label="Astryx">
          <a href="/download/">{t('nav.download')}</a>
          <a href="/#mods">{t('nav.mods')}</a>
          <a href="/#feedback">{t('nav.feedback')}</a>
          <a href={DISCORD} target="_blank" rel="noreferrer">{t('footer.discord')}</a>
        </nav>
        <p className="site-footer__legal">{t('footer.legal')}</p>
      </div>
    </footer>
  );
}
