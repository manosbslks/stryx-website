import { useState } from 'react';
import PixelIcon, { HEART } from '../components/PixelIcon';
import { DISCORD } from '../config';
import { useLang } from '../i18n';

// Netlify Forms reads the hidden copy of this form in index.html at deploy time;
// this one posts the same fields to it.
const LOCAL = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
const KINDS = ['idea', 'bug', 'other'];

export default function Feedback() {
  const { t, lang } = useLang();
  const [kind, setKind] = useState('idea');
  const [hearts, setHearts] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | sent | error | empty | local

  const submit = async e => {
    e.preventDefault();
    if (!message.trim()) { setState('empty'); return; }
    if (LOCAL) { setState('local'); return; }
    setState('sending');
    const body = new URLSearchParams({
      'form-name': 'feedback',
      'bot-field': e.target.elements['bot-field'].value,
      kind,
      hearts: hearts ? String(hearts) : '',
      message: message.trim(),
      contact: contact.trim(),
      lang
    });
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
    } catch {
      setState('error');
    }
  };

  const reset = () => {
    setMessage(''); setContact(''); setHearts(0); setKind('idea'); setState('idle');
  };

  const lit = hover || hearts;

  return (
    <section id="feedback" className="feedback">
      <div className="container feedback__grid">
        <div className="feedback__intro">
          <h2>{t('feedback.title')}</h2>
          <p>{t('feedback.text')}</p>
          <a className="text-link" href={DISCORD} target="_blank" rel="noreferrer">{t('feedback.discord')}</a>
        </div>

        {state === 'sent' ? (
          <div className="feedback__done" role="status">
            <PixelIcon rows={HEART} size={4} className="heart is-on" />
            <p>{t('feedback.sent')}</p>
            <button type="button" className="button button--quiet" onClick={reset}>{t('feedback.sendAnother')}</button>
          </div>
        ) : (
          <form className="feedback__form" name="feedback" method="POST" onSubmit={submit} noValidate>
            <input type="hidden" name="form-name" value="feedback" />
            <p className="visually-hidden">
              <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
            </p>

            <fieldset className="field">
              <legend>{t('feedback.kind')}</legend>
              <div className="chips">
                {KINDS.map(k => (
                  <label key={k} className={`chip${kind === k ? ' is-on' : ''}`}>
                    <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
                    <span>{t(`feedback.kinds.${k}`)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="field">
              <legend>{t('feedback.hearts')}</legend>
              <div className="hearts" onPointerLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map(n => (
                  <label key={n} className="hearts__one" onPointerEnter={() => setHover(n)}>
                    <input
                      type="radio"
                      name="hearts"
                      value={n}
                      checked={hearts === n}
                      onChange={() => setHearts(n)}
                      aria-label={t('feedback.heartsLabel', { n })}
                    />
                    <PixelIcon rows={HEART} size={4} className={`heart${n <= lit ? ' is-on' : ''}`} />
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="fb-message">{t('feedback.message')}</label>
              <textarea
                id="fb-message"
                name="message"
                rows="5"
                value={message}
                placeholder={t('feedback.messagePlaceholder')}
                onChange={e => { setMessage(e.target.value); if (state === 'empty') setState('idle'); }}
                aria-invalid={state === 'empty' || undefined}
                aria-describedby={state === 'empty' ? 'fb-status' : undefined}
              />
            </div>

            <div className="field">
              <label htmlFor="fb-contact">{t('feedback.contact')}</label>
              <input id="fb-contact" name="contact" type="text" value={contact} onChange={e => setContact(e.target.value)} aria-describedby="fb-contact-hint" />
              <p id="fb-contact-hint" className="field__hint">{t('feedback.contactHint')}</p>
            </div>

            <div className="feedback__send">
              <button className="button button--action" type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? t('feedback.sending') : t('feedback.send')}
              </button>
              <p id="fb-status" className={`feedback__status feedback__status--${state}`} role="status">
                {state === 'error' && t('feedback.error')}
                {state === 'empty' && t('feedback.empty')}
                {state === 'local' && t('feedback.local')}
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
