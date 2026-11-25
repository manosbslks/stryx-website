import PixelIcon, { DOWNLOAD as DOWNLOAD_ICON } from './PixelIcon';
import { DOWNLOAD } from '../config';
import { useLang } from '../i18n';

// The big download button, shaped like the launcher's Play button: the action on top,
// what you get underneath.
export default function PlayButton({ direct = false, label }) {
  const { t } = useLang();
  return (
    <a
      className="play-button"
      href={direct ? DOWNLOAD.url : '/download/'}
      download={direct ? DOWNLOAD.file : undefined}
    >
      <PixelIcon rows={DOWNLOAD_ICON} size={3} />
      <span className="play-button__text">
        <span>{label ?? t('download.button')}</span>
        <small>{t('download.buttonMeta', { version: DOWNLOAD.version, size: DOWNLOAD.size })}</small>
      </span>
    </a>
  );
}
