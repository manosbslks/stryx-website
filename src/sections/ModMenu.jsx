import { useEffect, useMemo, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import Keycap from '../components/Keycap';
import PixelIcon, { SEARCH } from '../components/PixelIcon';
import { CATEGORIES, MOD_NAMES } from '../strings';
import { useLang } from '../i18n';

// A working copy of the menu that Right Shift opens in game: the categories on the left,
// a card per mod with its On/Off switch, search, and the same keys as in game.
const ALL = CATEGORIES.flatMap(c => c.mods.map(id => ({ id, cat: c.id })));
// What a fresh install has turned off: 27 of 34 on, as in the game's own screenshot.
const OFF_AT_START = ['inventory', 'hitboxes', 'creative_speed', 'streaming', 'nickhider', 'reach', 'combo'];
const NAV = [{ id: 'all', icon: 'ui.mods', count: ALL.length }, ...CATEGORIES.map(c => ({ id: c.id, icon: c.icon, count: c.mods.length }))];

const typing = el => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
// Accents do not matter when searching: "ταχυτητα" finds "ταχύτητα".
const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function ModMenu() {
  const { t, lang } = useLang();
  const lenis = useLenis();
  const section = useRef(null);
  const grid = useRef(null);
  const search = useRef(null);
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [on, setOn] = useState(() => new Set(ALL.map(m => m.id).filter(id => !OFF_AT_START.includes(id))));
  const [client, setClient] = useState(true);
  const [selected, setSelected] = useState(null);

  const descriptions = t('mods.descriptions');
  const catName = id => t(`mods.categories.${id}`);

  const shown = useMemo(() => {
    const q = fold(query.trim());
    return ALL.filter(m => {
      if (cat !== 'all' && m.cat !== cat) return false;
      if (!q) return true;
      return fold(`${MOD_NAMES[m.id]} ${descriptions[m.id]} ${t(`mods.categories.${m.cat}`)}`).includes(q);
    });
  }, [cat, query, descriptions, t]);

  const current = shown.find(m => m.id === selected) ?? shown[0];
  const shownOn = shown.filter(m => on.has(m.id)).length;
  const heading = query.trim() ? t('mods.searchTitle') : cat === 'all' ? t('mods.all') : catName(cat);

  const toggle = id =>
    setOn(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const focusMod = id => {
    const card = grid.current?.querySelector(`[data-mod="${id}"]`);
    if (!card) return;
    card.querySelector('button').focus({ preventScroll: true });
    // Keep the card in view inside the menu, without moving the page.
    const box = grid.current;
    const top = card.offsetTop - box.offsetTop;
    if (top < box.scrollTop) box.scrollTop = top - 12;
    else if (top + card.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top + card.offsetHeight - box.clientHeight + 12;
  };

  const select = (id, focus) => {
    setSelected(id);
    if (focus) requestAnimationFrame(() => focusMod(id));
  };

  // Arrow keys move between cards, as in game. Any letter jumps into the search box.
  const onGridKey = e => {
    if (!current) return;
    const index = shown.indexOf(current);
    const cols = getComputedStyle(grid.current).gridTemplateColumns.split(' ').length;
    const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols, Home: -index, End: shown.length - 1 - index };
    if (e.key in moves) {
      e.preventDefault();
      if (e.key === 'ArrowUp' && index < cols) {
        search.current.focus();
        return;
      }
      const next = Math.min(shown.length - 1, Math.max(0, index + moves[e.key]));
      select(shown[next].id, true);
      return;
    }
    if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      setQuery(q => q + e.key);
      search.current.focus();
    }
  };

  const onSearchKey = e => {
    if ((e.key === 'ArrowDown' || e.key === 'Enter') && shown.length) {
      e.preventDefault();
      select(shown[0].id, true);
    } else if (e.key === 'Escape' && query) {
      e.preventDefault();
      setQuery('');
    }
  };

  // Right Shift on its own (not as part of a shortcut) brings you to the menu, as in game.
  // The title screen's button sends the same request.
  useEffect(() => {
    const open = () => {
      const go = () => search.current?.focus({ preventScroll: true });
      if (lenis) lenis.scrollTo(section.current, { offset: -24, duration: 1.1, onComplete: go });
      else {
        section.current.scrollIntoView({ behavior: 'smooth' });
        window.setTimeout(go, 500);
      }
    };
    let alone = false;
    const down = e => { alone = e.code === 'ShiftRight' && !e.repeat ? !typing(document.activeElement) : false; };
    const up = e => {
      if (e.code === 'ShiftRight' && alone) open();
      alone = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('astryx:menu', open);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('astryx:menu', open);
    };
  }, [lenis]);

  return (
    <section id="mods" className="mods" ref={section}>
      <div className="container mods__head">
        <h2>{t('mods.title')}</h2>
        <p>{t('mods.text')}</p>
        <ul className="mods__keys" aria-label={lang === 'el' ? 'Πλήκτρα' : 'Keys'}>
          <li><Keycap wide>Right Shift</Keycap><span>{t('nav.menu')}</span></li>
          <li><Keycap>A</Keycap><span>{t('mods.keysType')}</span></li>
          <li><Keycap>←</Keycap><Keycap>→</Keycap><Keycap>↑</Keycap><Keycap>↓</Keycap><span>{t('mods.keysMove')}</span></li>
          <li><Keycap wide>Space</Keycap><span>{t('mods.keysToggle')}</span></li>
        </ul>
      </div>

      <div className="container">
        <div className="screen mods__screen">
          <div className={`mm${client ? '' : ' is-client-off'}`}>
            <aside className="mm__side">
              <p className="mm__brand">
                <img src="/logo-64.png" alt="" width="28" height="28" />
                <span>Astryx Client</span>
              </p>
              <div className="mm__nav" role="group" aria-label={t('mods.title')}>
                {NAV.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    className={`mm__tab${cat === item.id && !query ? ' is-on' : ''}`}
                    aria-pressed={cat === item.id && !query}
                    onClick={() => { setCat(item.id); setQuery(''); setSelected(null); }}
                  >
                    <PixelIcon name={item.icon} size={2} />
                    <span>{item.id === 'all' ? t('mods.all') : catName(item.id)}</span>
                    <span className="mm__n">{item.count}</span>
                  </button>
                ))}
              </div>
              <label className="mm__client">
                <span>{t('mods.client')}</span>
                <input type="checkbox" role="switch" checked={client} onChange={e => setClient(e.target.checked)} />
                <span className="mm__switch" aria-hidden="true" />
              </label>
            </aside>

            <div className="mm__main">
              <div className="mm__top">
                <h3 className="mm__title">{heading}</h3>
                <p className="mm__count">{t('mods.count', { shown: shown.length, on: shownOn })}</p>
                <p className="mm__ticks" aria-hidden="true">
                  {CATEGORIES.map(c => (
                    <span key={c.id}>
                      {c.mods.map(id => <i key={id} className={on.has(id) ? 'is-on' : ''} />)}
                    </span>
                  ))}
                </p>
                <label className="mm__search">
                  <PixelIcon rows={SEARCH} size={2} />
                  <span className="visually-hidden">{t('mods.search')}</span>
                  <input
                    ref={search}
                    id="mods-search"
                    type="search"
                    value={query}
                    placeholder={t('mods.searchPlaceholder')}
                    autoComplete="off"
                    spellCheck="false"
                    onChange={e => { setQuery(e.target.value); setSelected(null); }}
                    onKeyDown={onSearchKey}
                  />
                </label>
              </div>

              {shown.length ? (
                <ul className="mm__grid" ref={grid} onKeyDown={onGridKey} data-lenis-prevent>
                  {shown.map(m => {
                    const isOn = on.has(m.id);
                    const isCurrent = m.id === current?.id;
                    return (
                      <li
                        key={m.id}
                        data-mod={m.id}
                        className={`mod${isOn ? ' is-on' : ''}${isCurrent ? ' is-current' : ''}`}
                        onPointerEnter={e => e.pointerType === 'mouse' && setSelected(m.id)}
                        onClick={e => e.target.closest('button') || select(m.id, true)}
                      >
                        <span className="mod__name">{MOD_NAMES[m.id]}</span>
                        <span className="mod__cat">{catName(m.cat)}</span>
                        <PixelIcon name={m.id} size={5} className="mod__icon" />
                        <span className="mod__desc" id={`mod-desc-${m.id}`}>{descriptions[m.id]}</span>
                        <button
                          type="button"
                          className="mod__switch"
                          aria-pressed={isOn}
                          aria-label={MOD_NAMES[m.id]}
                          aria-describedby={`mod-desc-${m.id}`}
                          tabIndex={isCurrent ? 0 : -1}
                          onFocus={() => setSelected(m.id)}
                          onClick={() => toggle(m.id)}
                        >
                          {isOn ? t('mods.on') : t('mods.off')}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="mm__empty" role="status">
                  <p>{t('mods.none', { q: query.trim() })}</p>
                  <button type="button" className="button button--quiet" onClick={() => { setQuery(''); search.current.focus(); }}>
                    {t('mods.clearSearch')}
                  </button>
                </div>
              )}

              {client ? (
                <p className="mm__info tooltip" aria-hidden="true">
                  {current && <><strong>{MOD_NAMES[current.id]}</strong> {descriptions[current.id]}</>}
                </p>
              ) : (
                <p className="mm__info tooltip" role="status">{t('mods.clientOff')}</p>
              )}
            </div>
          </div>
        </div>
        <p className="mods__note">{t('mods.note')}</p>
      </div>
    </section>
  );
}
