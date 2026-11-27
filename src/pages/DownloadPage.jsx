import { useRef, useState } from 'react';
import SplitText from '../components/reactbits/SplitText';
import PlayButton from '../components/PlayButton';
import { DOWNLOAD } from '../config';
import { VERSIONS } from '../data/versions';
import { useLang } from '../i18n';
import { gsap, useGSAP } from '../lib/gsap';
import { useReducedMotion } from '../lib/useReducedMotion';

const formatDate = (iso, lang) =>
  new Intl.DateTimeFormat(lang === 'el' ? 'el-GR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));

export default function DownloadPage() {
  const { t, lang } = useLang();
  const reduced = useReducedMotion();
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  // What the version on offer changed; the versions page has every release.
  const latest = VERSIONS.find(v => v.version === DOWNLOAD.version) ?? VERSIONS[0];

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from('.dl__reveal', { autoAlpha: 0, y: 12, duration: 0.6, ease: 'power3.out', stagger: 0.07, delay: 0.3 });
    },
    { scope: root, dependencies: [reduced] }
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(DOWNLOAD.sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main ref={root} className="dl">
      <section className="container dl__hero">
        <div className="dl__copy">
          <SplitText
            key={t('download.title')}
            text={t('download.title')}
            tag="h1"
            className="dl__title"
            splitType="words"
            effect="rise"
            mask
            trigger="load"
            delay={60}
            duration={0.8}
            textAlign="left"
          />
          <p className="lead dl__reveal">{t('download.text')}</p>

          <div className="dl__get dl__reveal">
            <PlayButton direct />
          </div>

          <dl className="dl__facts dl__reveal">
            <div><dt>{t('download.version')}</dt><dd>{DOWNLOAD.version}</dd></div>
            <div><dt>{t('download.released')}</dt><dd>{formatDate(DOWNLOAD.date, lang)}</dd></div>
            <div><dt>{t('download.size')}</dt><dd>{DOWNLOAD.size}</dd></div>
            <div><dt>{t('download.file')}</dt><dd className="dl__file">{DOWNLOAD.file}</dd></div>
          </dl>

          <div className="dl__hash dl__reveal">
            <span>{t('download.checksum')}</span>
            <code>{DOWNLOAD.sha256}</code>
            <button type="button" className="button button--small" onClick={copy}>
              {copied ? t('download.copied') : t('download.copy')}
            </button>
          </div>
        </div>

        <figure className="screen dl__splash dl__reveal">
          <img src="/splash.gif" alt="" width="960" height="600" />
        </figure>
      </section>

      <section className="dl__steps">
        <div className="container">
          <h2>{t('download.stepsTitle')}</h2>
          <ol className="steps">
            {t('download.steps').map((step, i) => (
              <li key={step.title}>
                <span className="steps__n" aria-hidden="true">{i + 1}</span>
                <h3>{step.title.replace('{file}', DOWNLOAD.file)}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container dl__more">
        <div>
          <h2>{t('download.needsTitle')}</h2>
          <ul className="square-list">
            {t('download.needs').map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div>
          <h2>{t('download.newTitle', { version: DOWNLOAD.version })}</h2>
          <p className="dl__news-name">{latest.title[lang] ?? latest.title.en}</p>
          <ul className="vr__items dl__news">
            {latest.items.map(item => (
              <li key={item.en} className={`vr__item vr__item--${item.kind}`}>
                <span className="vr__tag">{t(`versions.kinds.${item.kind}`)}</span>
                <span>{item[lang] ?? item.en}</span>
              </li>
            ))}
          </ul>
          <a className="text-link dl__all" href="/versions/">{t('download.allVersions')}</a>
        </div>
      </section>

      <section className="container dl__end">
        <p>{t('download.license')}</p>
        <a className="text-link" href="/">{t('download.back')}</a>
      </section>
    </main>
  );
}
