import { useEffect } from 'react';
import Hero from '../sections/Hero';
import Free from '../sections/Free';
import Tour from '../sections/Tour';
import ModMenu from '../sections/ModMenu';
import Launcher from '../sections/Launcher';
import Feedback from '../sections/Feedback';
import { ScrollTrigger } from '../lib/gsap';

// Links such as /#feedback from the Download page: the sections only exist once React has
// drawn them, so the browser cannot jump there by itself.
// The pinned tour changes the page height whenever ScrollTrigger measures again, so the jump
// is repeated after each measurement during the first moments, then left to the visitor.
function useJumpToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return undefined;
    let settled = false;
    const jump = () => {
      const target = document.getElementById(id);
      if (!settled && target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY);
    };
    const start = () => (document.fonts?.ready ?? Promise.resolve()).then(() => ScrollTrigger.refresh());
    ScrollTrigger.addEventListener('refresh', jump);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    const stop = window.setTimeout(() => { settled = true; }, 2500);
    const giveUp = () => { settled = true; };
    window.addEventListener('wheel', giveUp, { once: true, passive: true });
    window.addEventListener('touchstart', giveUp, { once: true, passive: true });
    return () => {
      ScrollTrigger.removeEventListener('refresh', jump);
      window.removeEventListener('load', start);
      window.removeEventListener('wheel', giveUp);
      window.removeEventListener('touchstart', giveUp);
      window.clearTimeout(stop);
    };
  }, []);
}

export default function Home() {
  useJumpToHash();
  return (
    <main>
      <Hero />
      <Tour />
      <ModMenu />
      <Launcher />
      <Free />
      <Feedback />
    </main>
  );
}
