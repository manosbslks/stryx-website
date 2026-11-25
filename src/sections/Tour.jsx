import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import Keycap from '../components/Keycap';
import PixelIcon from '../components/PixelIcon';
import { TOUR } from '../strings';
import { useLang } from '../i18n';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';

const typing = el => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
const WIDE = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';

/** Hold C (or press the picture) to zoom, as in the game. */
function ZoomShot({ item, active, alt }) {
  const root = useRef(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!active) return undefined;
    const down = e => !e.repeat && e.code === 'KeyC' && !typing(document.activeElement) && setZoomed(true);
    const up = e => e.code === 'KeyC' && setZoomed(false);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      setZoomed(false);
    };
  }, [active]);

  useGSAP(
    () => {
      const [before, after] = root.current.querySelectorAll('img');
      // The crosshair sits at 18% across this crop, so that is where the view zooms to.
      gsap.to(before, { scale: zoomed ? 1.9 : 1, duration: zoomed ? 0.45 : 0.35, ease: zoomed ? 'power2.in' : 'power2.out' });
      gsap.to(after, { autoAlpha: zoomed ? 1 : 0, duration: 0.22, delay: zoomed ? 0.2 : 0, ease: 'none' });
    },
    { scope: root, dependencies: [zoomed] }
  );

  return (
    <div
      className="tour__media tour__media--zoom"
      ref={root}
      onPointerDown={e => { e.preventDefault(); setZoomed(true); }}
      onPointerUp={() => setZoomed(false)}
      onPointerLeave={() => setZoomed(false)}
      onPointerCancel={() => setZoomed(false)}
      onContextMenu={e => e.preventDefault()}
    >
      <img src={`/shots/${item.image}`} alt={alt} width={item.w} height={item.h} decoding="async" fetchPriority="low" draggable="false" />
      <img src={`/shots/${item.alt}`} alt="" width={item.w} height={item.h} decoding="async" fetchPriority="low" draggable="false" />
    </div>
  );
}

/** Night on the left, Fullbright on the right of the line. */
function CompareShot({ item, alt }) {
  const { t } = useLang();
  const [pos, setPos] = useState(50);
  return (
    <div className="tour__media tour__media--compare" style={{ '--pos': `${pos}%`, '--p': pos / 100 }}>
      <img src={`/shots/${item.image}`} alt={alt} width={item.w} height={item.h} decoding="async" fetchPriority="low" draggable="false" />
      <img className="compare__after" src={`/shots/${item.alt}`} alt="" width={item.w} height={item.h} decoding="async" fetchPriority="low" draggable="false" />
      <span className="compare__line" aria-hidden="true" />
      <span className="compare__tag compare__tag--before">{t('tour.before')}</span>
      <span className="compare__tag compare__tag--after">{t('tour.after')}</span>
      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        aria-label={t('tour.compareLabel')}
        onChange={e => setPos(Number(e.target.value))}
      />
    </div>
  );
}

export default function Tour() {
  const { t } = useLang();
  const lenis = useLenis();
  const section = useRef(null);
  const track = useRef(null);
  const tween = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray('.tour__panel', track.current);
      const mm = gsap.matchMedia();

      mm.add(WIDE, () => {
        const distance = () => Math.max(0, track.current.scrollWidth - window.innerWidth);
        const slide = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section.current.querySelector('.tour__pin'),
            pin: true,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: 0.5,
            invalidateOnRefresh: true,
            anticipatePin: 1
          }
        });
        tween.current = slide;
        panels.forEach((panel, i) =>
          ScrollTrigger.create({
            trigger: panel,
            containerAnimation: slide,
            start: 'left 55%',
            end: 'right 55%',
            onToggle: self => self.isActive && setActive(i)
          })
        );
        return () => { tween.current = null; };
      });

      mm.add(`not all and ${WIDE}`, () => {
        panels.forEach((panel, i) =>
          ScrollTrigger.create({
            trigger: panel,
            start: 'top 60%',
            end: 'bottom 60%',
            onToggle: self => self.isActive && setActive(i)
          })
        );
      });
    },
    { scope: section, dependencies: [] }
  );

  // The item name over the hotbar, like the game shows it when you switch slots.
  useGSAP(
    () => {
      gsap.fromTo('.hotbar__name', { autoAlpha: 0, y: 4 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out' });
    },
    { scope: section, dependencies: [active] }
  );

  const go = i => {
    const panel = track.current.children[i];
    if (!panel) return;
    const slide = tween.current;
    let y;
    if (slide) {
      const st = slide.scrollTrigger;
      const distance = track.current.scrollWidth - window.innerWidth;
      const target = panel.offsetLeft + panel.offsetWidth / 2 - window.innerWidth * 0.55;
      y = st.start + Math.min(1, Math.max(0, target / distance)) * (st.end - st.start);
    } else {
      y = panel.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.2;
    }
    if (lenis) lenis.scrollTo(y, { duration: 1 });
    else window.scrollTo({ top: y });
    setActive(i);
  };

  // 1 to 9 pick a slot, as on the hotbar, while this part of the page is on screen.
  useEffect(() => {
    const onKey = e => {
      if (typing(document.activeElement) || e.ctrlKey || e.metaKey || e.altKey) return;
      const n = Number(e.key);
      if (!Number.isInteger(n) || n < 1 || n > TOUR.length) return;
      const box = section.current.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight * 0.6) return;
      go(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const items = t('tour.items');

  return (
    <section id="features" className="tour" ref={section}>
      <div className="tour__pin">
        <div className="container tour__head">
          <h2>{t('tour.title')}</h2>
          <p>{t('tour.text')}</p>
        </div>

        <div className="tour__viewport">
          <div className="tour__track" ref={track}>
            {TOUR.map((item, i) => {
              const copy = items[item.id];
              return (
                <article
                  key={item.id}
                  className={`tour__panel${i === active ? ' is-active' : ''}`}
                  style={{ '--ratio': item.w / item.h }}
                  aria-labelledby={`tour-${item.id}`}
                >
                  {item.interactive === 'zoom' ? (
                    <ZoomShot item={item} active={i === active} alt={copy.name} />
                  ) : item.interactive === 'compare' ? (
                    <CompareShot item={item} alt={copy.name} />
                  ) : (
                    <div className="tour__media">
                      <img src={`/shots/${item.image}`} alt={copy.name} width={item.w} height={item.h} decoding="async" fetchPriority="low" />
                    </div>
                  )}
                  <div className="tour__caption">
                    <div className="tour__title">
                      <span className="tour__number" aria-hidden="true">{i + 1}</span>
                      <h3 id={`tour-${item.id}`}>{copy.name}</h3>
                      {item.keys?.map(k => <Keycap key={k} wide={k.length > 1}>{k}</Keycap>)}
                    </div>
                    <p>{copy.text}</p>
                    {item.interactive === 'zoom' && <p className="tour__hint">{t('tour.zoomHint')}</p>}
                    {item.interactive === 'compare' && <p className="tour__hint">{t('tour.compareHint')}</p>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="hotbar-wrap">
          <p className="hotbar__name" aria-live="polite">{items[TOUR[active].id].name}</p>
          <div className="hotbar" role="group" aria-label={t('tour.title')}>
            {TOUR.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-current={i === active ? 'true' : undefined}
                aria-label={t('tour.slot', { n: i + 1, name: items[item.id].name })}
                className={`hotbar__slot${i === active ? ' is-active' : ''}`}
                onClick={() => go(i)}
              >
                <PixelIcon name={item.icon} size={2} />
                <span className="hotbar__count">{i + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
