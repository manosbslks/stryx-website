import { useLang } from '../i18n';

export default function Launcher() {
  const { t } = useLang();
  return (
    <section className="launcher">
      <div className="container launcher__grid">
        <div className="launcher__copy">
          <h2>{t('launcher.title')}</h2>
          <p className="lead">{t('launcher.text')}</p>
          <ul className="square-list">
            {t('launcher.points').map(point => <li key={point}>{point}</li>)}
          </ul>
        </div>
        <figure className="screen launcher__shot">
          <img src="/shots/launcher-home.png" alt={t('launcher.image')} width="1304" height="781" loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  );
}
