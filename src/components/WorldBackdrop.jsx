import { useMemo, useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

// The blurred world behind the title screen. On load it is covered in stone and the chunks
// appear from the middle outwards, the way the game loads the land around the player.
const SHADES = ['#1d1e22', '#222328', '#27292e', '#1a1b1f', '#2c2e33'];
const shadeFor = i => SHADES[(i * 7919 + ((i * 31) % 13)) % SHADES.length];

export default function WorldBackdrop({ src, reduced = false }) {
  const root = useRef(null);
  const [{ cols, rows }] = useState(() => {
    const cols = window.innerWidth < 700 ? 8 : 16;
    return { cols, rows: Math.max(6, Math.round((cols * window.innerHeight) / window.innerWidth)) };
  });
  const cells = useMemo(() => Array.from({ length: cols * rows }, (_, i) => i), [cols, rows]);

  useGSAP(
    () => {
      const wall = root.current.querySelector('.world__wall');
      if (reduced) {
        gsap.set(wall, { display: 'none' });
        return;
      }
      // Distance from the middle, with a little noise so the edge of the loaded land is ragged.
      const delays = cells.map(i => {
        const x = (i % cols) - (cols - 1) / 2;
        const y = Math.floor(i / cols) - (rows - 1) / 2;
        const d = Math.hypot(x / cols, y / rows) / Math.hypot(0.5, 0.5);
        return 0.15 + d * 0.85 + ((i * 2654435761) % 997) / 997 * 0.22;
      });
      gsap.to(wall.children, {
        autoAlpha: 0,
        duration: 0.01,
        delay: i => delays[i],
        onComplete: () => gsap.set(wall, { display: 'none' })
      });
    },
    { scope: root, dependencies: [] }
  );

  return (
    <div className="world" ref={root} aria-hidden="true">
      <img className="world__img" src={src} alt="" width="1280" height="720" fetchPriority="high" />
      <div className="world__wall" style={{ '--cols': cols, '--rows': rows }}>
        {cells.map(i => (
          <span key={i} style={{ background: shadeFor(i) }} />
        ))}
      </div>
    </div>
  );
}
