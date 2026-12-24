import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import InvertText from './InvertText';

type Variant = 'ink' | 'on-dark';

// The sweep label's own colour, inverted — so InvertText can flip the letters
// to something visible against it (the cursor dot is already the same colour
// as the sweep label itself, since both are "opposite of the section").
const INVERT_COLOR: Record<Variant, string> = { ink: '#0A0A0F', 'on-dark': '#FFFFFF' };

// Full static class strings so Tailwind keeps them (no dynamic concatenation).
// Every button is transparent by default — it takes on whatever colour the
// section behind it already is — with an outline + label in the inverse
// colour. On hover, a whole new "sheet" (fill colour + inverted label,
// together as one unit) slides up and covers it.
const V: Record<Variant, { ring: string; fill: string; text: string }> = {
  ink: { ring: 'border-site-ink text-site-ink', fill: 'bg-site-ink', text: 'text-white' },
  'on-dark': { ring: 'border-white text-white', fill: 'bg-white', text: 'text-site-ink' },
};

// `solid` — the primary booking CTA. Filled at rest (touch has no hover, so an
// outline-only primary never reads as the main action on phones); the sweep
// brings in the accent instead.
const SOLID: Record<Variant, { ring: string; fill: string; text: string }> = {
  // Border turns accent with the sweep, so no dark/white outline rims the purple fill.
  ink: { ring: 'border-site-ink bg-site-ink text-white transition-colors duration-[550ms] ease-brand hover:border-site-accent', fill: 'bg-site-accent', text: 'text-white' },
  'on-dark': { ring: 'border-white bg-white text-site-ink transition-colors duration-[550ms] ease-brand hover:border-site-accent', fill: 'bg-site-accent', text: 'text-white' },
};

/**
 * FillButton — transparent-by-default outlined pill. On hover, a second full
 * copy of the button — inverted fill + inverted label, moving as one piece —
 * slides up from below and covers the base label, so it reads as a new
 * button sliding in rather than the same label just recolouring in place.
 * Static — no magnetic pull. Renders a router <Link> (to) or an <a> (href).
 * Reduced-motion → instant swap, no slide.
 */
export default function FillButton({
  to,
  href,
  onClick,
  children,
  variant = 'ink',
  className = '',
  dataCursor = 'link',
  external = false,
  type = 'button',
  disabled = false,
  solid = false,
}: {
  /** Filled at rest — the primary "book a call" action only. */
  solid?: boolean;
  to?: string;
  href?: string;
  /** Click handler. On an <a> it runs alongside the link (use preventDefault to take over). */
  onClick?: (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  dataCursor?: 'view' | 'link';
  external?: boolean;
  /** 'submit' makes this the form's real submit control (Enter key works). */
  type?: 'button' | 'submit';
  disabled?: boolean;
}) {
  const v = (solid ? SOLID : V)[variant];
  // Tells the cursor what colour this button's hover-fill sweep turns it —
  // it can't be inferred from computed background-color since the fill is a
  // translated sibling <span>, not the anchor's own background.
  const cursorBg = solid || variant !== 'on-dark' ? 'dark' : 'light';
  const cls = `group relative inline-flex shrink-0 min-h-[60px] items-center justify-center whitespace-nowrap overflow-hidden rounded-full border px-11 py-5 text-[16px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-offset-2 md:min-h-[64px] md:px-12 md:text-[17px] ${
    variant === 'on-dark' ? 'focus-visible:ring-white' : 'focus-visible:ring-site-accent'
  } ${v.ring} ${className}`;

  const inner = (
    <>
      {/* Base label — sits underneath, in the outline colour, always present */}
      <span className="relative z-0">{children}</span>

      {/* The incoming "sheet" — fill colour + inverted label riding together
          as one unit, translated fully off-screen at rest. On hover it
          slides up and over the base label as a single piece, instead of
          the label just recolouring where it already sits. */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 flex translate-y-[102%] items-center justify-center transition-transform duration-[550ms] ease-brand group-hover:translate-y-0 motion-reduce:transition-none ${v.fill}`}
      >
        <span className={`${v.text} pointer-events-auto`}>
          {typeof children === 'string' ? (
            <InvertText invertColor={INVERT_COLOR[variant]}>{children}</InvertText>
          ) : (
            children
          )}
        </span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} data-cursor={dataCursor} data-cursor-bg={cursorBg} className={cls}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        data-cursor={dataCursor}
        data-cursor-bg={cursorBg}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-cursor={dataCursor}
      data-cursor-bg={cursorBg}
      className={`${cls} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {inner}
    </button>
  );
}
