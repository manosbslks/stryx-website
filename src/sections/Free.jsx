import PlayButton from '../components/PlayButton';
import { useLang } from '../i18n';

// The closing argument, with the download right under it.
export default function Free() {
  const { t } = useLang();
  return (
    <section id="free" className="free">
      <div className="container free__grid">
        <h2 className="free__title">{t('free.title')}</h2>
        <div className="free__body">
          <p className="free__text">{t('free.text')}</p>
          <ul className="free__points">
            {t('free.points').map(point => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
          <PlayButton label={t('free.cta')} />
        </div>
      </div>
    </section>
  );
}
