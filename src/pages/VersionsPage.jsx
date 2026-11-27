import { useMemo, useRef, useState } from 'react';
import SplitText from '../components/reactbits/SplitText';
import PlayButton from '../components/PlayButton';
import { VERSIONS } from '../data/versions';
import { useLang } from '../i18n';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useReducedMotion } from '../lib/useReducedMotion';

const KINDS = ['all', 'fix', 'new', 'fast'];

const formatDate = (iso, lang) =>
  new Intl.DateTimeFormat(lang === 'el' ? 'el-GR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));

// Every release, newest first, on a timeline. The chips at the top show only fixes, new things
// or speed-ups; a release with none of the chosen kind is left out.
export default function VersionsPage() {
  const { t, lang } = useLang();
  const reduced = useReducedMotion();
  const root = useRef(null);
  const [kind, setKind] = useState('all');

  const shown = useMemo(
    () => VERSIONS.map(v => ({ ...v, items: v.items.filter(i => kind === 'all' || i.kind === kind) })).filter(v => v.items.length > 0),
    [kind]
  );

  const counts = useMemo(() => {
    const c = { all: 0, fix: 0, new: 0, fast: 0 };
    for (const v of VERSIONS) for (const i of v.items) { c.all++; c[i.kind]++; }
    return c;
  }, []);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from('.vr__reveal', { autoAlpha: 0, y: 12, duration: 0.6, ease: 'power3.out', stagger: 0.07, delay: 0.3 });
    },
    { scope: root, dependencies: [reduced] }
  );

  // The releases slide in one after another, on arrival and each time the filter changes.
  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo('.vr__release', { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06, overwrite: true });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [reduced, kind] }
  );

  return (
    <main ref={root} className="vr">
      <section className="container vr__hero">
        <div>
          <SplitText
            key={t('versions.title')}
            text={t('versions.title')}
            tag="h1"
            className="vr__title"
            splitType="words"
            effect="rise"
            mask
            trigger="load"
            delay={60}
            duration={0.8}
            textAlign="left"
          />
          <p className="lead vr__reveal">{t('versions.text', { n: VERSIONS.length })}</p>
        </div>
        <div className="vr__get vr__reveal">
          <PlayButton direct />
        </div>
      </section>

      <section className="container">
        <div className="vr__filters vr__reveal" role="group" aria-label={t('versions.filter')}>
          {KINDS.map(k => (
            <button
              key={k}
              type="button"
              className={`chip vr__chip vr__chip--${k}${kind === k ? ' is-on' : ''}`}
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
            >
              {t(`versions.kinds.${k}`)}
              <span className="vr__count">{counts[k]}</span>
            </button>
          ))}
        </div>

        <ol className="vr__timeline">
          {shown.map((v, index) => (
            <li key={v.version} className={`vr__release${v.version === VERSIONS[0].version ? ' is-latest' : ''}`} id={`v${v.version.replaceAll('.', '-')}`}>
              <span className="vr__dot" aria-hidden="true" />
              <header className="vr__head">
                <h2 className="vr__version">{v.version}</h2>
                {v.version === VERSIONS[0].version && <span className="vr__latest">{t('versions.latest')}</span>}
                <time dateTime={v.date}>{formatDate(v.date, lang)}</time>
              </header>
              <p className="vr__name">{v.title[lang] ?? v.title.en}</p>
              <ul className="vr__items">
                {v.items.map(item => (
                  <li key={item.en} className={`vr__item vr__item--${item.kind}`}>
                    <span className="vr__tag">{t(`versions.kinds.${item.kind}`)}</span>
                    <span>{item[lang] ?? item.en}</span>
                  </li>
                ))}
              </ul>
              {index === 0 && v.version === VERSIONS[0].version && (
                <a className="text-link vr__dl" href="/download/">{t('versions.download', { version: v.version })}</a>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="container dl__end">
        <p>{t('download.license')}</p>
        <a className="text-link" href="/">{t('download.back')}</a>
      </section>
    </main>
  );
}
