import glyphs from '../data/glyphs.json';

// The same one-colour pixel icons as the in-game menu, drawn from the game's own glyph rows.
const cache = new Map();

const pathFor = rows => {
  let d = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (row[x] !== '#') { x++; continue; }
      let run = 1;
      while (row[x + run] === '#') run++;
      d += `M${x} ${y}h${run}v1h-${run}z`;
      x += run;
    }
  });
  return d;
};

export const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
export const DOWNLOAD = ['..###..', '..###..', '..###..', '#######', '.#####.', '..###..', '...#...', '.......', '#######'];
export const SEARCH = ['.###...', '#...#..', '#...#..', '#...#..', '.###...', '....##.', '.....##'];
export const CLOSE = ['#...#', '.#.#.', '..#..', '.#.#.', '#...#'];

export default function PixelIcon({ name, rows, size = 2, className = '', label }) {
  const shape = rows || glyphs[name];
  if (!shape) return null;
  const key = shape.join('|');
  if (!cache.has(key)) cache.set(key, pathFor(shape));
  const w = Math.max(...shape.map(r => r.length));
  const h = shape.length;
  return (
    <svg
      className={`pixel-icon ${className}`}
      width={w * size}
      height={h * size}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={cache.get(key)} fill="currentColor" />
    </svg>
  );
}
