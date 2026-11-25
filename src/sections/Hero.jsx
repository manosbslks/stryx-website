import { useRef } from 'react';
import SplitText from '../components/reactbits/SplitText';
import Keycap from '../components/Keycap';
import PixelIcon, { DOWNLOAD as DOWNLOAD_ICON } from '../components/PixelIcon';
import WorldBackdrop from '../components/WorldBackdrop';
import { DOWNLOAD } from '../config';
import { useLang } from '../i18n';
import { gsap, useGSAP } from '../lib/gsap';
import { useReducedMotion } from '../lib/useReducedMotion';

// The page opens on the client's own title screen: the logo with its splash text,
// the headline where the game shows "Client for Minecraft", and the menu buttons.
export const openMenu = () => window.dispatchEvent(new CustomEvent('astryx:menu'));

export default function Hero() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const root = useRef(null);

  // The one load sequence: the world loads in, the logo settles, the splash pops,
  // the headline rises word by word (SplitText) and the buttons follow.
  useGSAP(
    () => {
      if (reduced) return;
      gsap
        .timeline({ delay: 0.2 })
        .from('.hero__logo', { autoAlpha: 0, y: -18, scale: 0.94, duration: 0.8, ease: 'power3.out' })
        .from('.splash', { autoAlpha: 0, scale: 0.3, duration: 0.45, ease: 'back.out(2.2)' }, '-=0.25')
        .from('.hero__reveal', { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.07, ease: 'power3.out' }, '-=0.35');
    },
    { scope: root, dependencies: [reduced] }
  );

  return (
    <section className="hero" ref={root}>
      <WorldBackdrop src="/shots/title.jpg" reduced={reduced} />

      <div className="hero__screen">
        <div className="hero__mark">
          <img
            className="hero__logo"
            src="/logo-192.png"
            srcSet="/logo-192.png 1x, /logo-352.png 2x"
            alt="Astryx"
            width="176"
            height="176"
            fetchPriority="high"
          />
          <p className="splash" aria-hidden="true"><span>{t('hero.splash')}</span></p>
        </div>

        <SplitText
          key={t('hero.title')}
          text={t('hero.title')}
          tag="h1"
          className="hero__title"
          splitType="words"
          effect="rise"
          mask
          trigger="load"
          delay={45}
          duration={0.9}
          textAlign="center"
        />
        <p className="hero__text hero__reveal">{t('hero.text')}</p>

        <div className="title-menu hero__reveal">
          <a className="title-button title-button--action" href="/download/">
            <PixelIcon rows={DOWNLOAD_ICON} size={2} />
            <span>{t('hero.download')}</span>
          </a>
          <a className="title-button" href="#features">
            <PixelIcon name="freelook" size={2} />
            <span>{t('hero.tour')}</span>
          </a>
          <button className="title-button" type="button" onClick={openMenu}>
            <PixelIcon name="ui.mods" size={2} />
            <span>{t('hero.menu')}</span>
            <Keycap wide>Right Shift</Keycap>
          </button>
        </div>
        <p className="hero__meta hero__reveal">{t('hero.meta', { version: DOWNLOAD.version })}</p>
      </div>

      <p className="hero__corner hero__corner--left hero__reveal">
        {t('hero.cornerLeft', { version: DOWNLOAD.version, mc: DOWNLOAD.minecraft })}
      </p>
      <p className="hero__corner hero__corner--right hero__reveal">{t('hero.cornerRight')}</p>
    </section>
  );
}
