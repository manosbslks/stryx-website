// A keyboard key in the stepped block shape. `pressed` shows it held down.
export default function Keycap({ children, pressed = false, wide = false, as: Tag = 'kbd', ...rest }) {
  return (
    <Tag className={`keycap${wide ? ' keycap--wide' : ''}${pressed ? ' is-pressed' : ''}`} {...rest}>
      <span className="keycap__face">{children}</span>
    </Tag>
  );
}
