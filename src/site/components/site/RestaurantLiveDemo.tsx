import { useEffect, useRef, useState } from 'react';
import Panel from '../craft/Panel';
import SplitReveal from '../craft/SplitReveal';
import { RD_ASSETS, RD_DEMO } from '../../data/restaurant-direct';

type View = 'customer' | 'staff';

const VIEWS: { id: View; label: string; hint: string; path: string; poster: string; mobilePoster: string }[] = [
  {
    id: 'customer',
    label: 'Customer site',
    hint: 'Order a couple of burgers and pick a collection time.',
    path: RD_DEMO.customerPath,
    poster: RD_ASSETS.customerMenu,
    mobilePoster: RD_ASSETS.mobileOrder,
  },
  {
    id: 'staff',
    label: 'Staff console',
    hint: 'Open the kitchen queue to see orders and update their status.',
    path: RD_DEMO.staffPath,
    poster: RD_ASSETS.staffToday,
    mobilePoster: RD_ASSETS.mobileStaffToday,
  },
];

// Once opened, keep each view mounted so visitors can switch without losing their place.
export default function RestaurantLiveDemo() {
  const [view, setView] = useState<View>('customer');
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState<Record<View, boolean>>({ customer: false, staff: false });
  const frameWrapRef = useRef<HTMLDivElement>(null);

  const launchRef = useRef<HTMLButtonElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);

  const start = () => {
    setLoaded((previous) => ({ ...previous, [view]: true }));
    setLive(true);
  };

  const finish = () => {
    setLive(false);
    requestAnimationFrame(() => launchRef.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    if (live) doneRef.current?.focus({ preventScroll: true });
  }, [live]);

  // Escape releases the demo so the page scrolls normally again.
  useEffect(() => {
    if (!live) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [live]);

  // A click anywhere outside the frame also releases it.
  useEffect(() => {
    if (!live) return;
    const onDown = (e: PointerEvent) => {
      if (!frameWrapRef.current?.contains(e.target as Node)) setLive(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [live]);

  const current = VIEWS.find((v) => v.id === view)!;

  return (
    <Panel bg="white" id="demo" className="scroll-mt-20 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <SplitReveal
            as="h2"
            segments={[{ text: 'Try an order' }, { text: 'at Jimmy’s.', serif: true }]}
            className="text-[clamp(34px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.03em] text-site-ink"
          />
          <p className="mt-7 max-w-[54ch] text-[17px] leading-[1.65] text-site-text-body md:text-[18px]">
            Place a demo order on the customer site, then switch to the staff console to see it
            appear in the kitchen queue. The demo uses Jimmy&rsquo;s menu and design, with
            fictional orders and guests.
          </p>
        </div>

        {/* View switch */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <div role="tablist" aria-label="Demo view" className="flex flex-wrap gap-3">
            {VIEWS.map((v) => {
              const selected = v.id === view;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  id={`rd-tab-${v.id}`}
                  aria-selected={selected}
                  aria-controls="rd-demo-panel"
                  data-cursor="link"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => { setLive(false); setView(v.id); }}
                  onKeyDown={(event) => {
                    const keys: Record<string, View> = {
                      Home: 'customer', End: 'staff',
                      ArrowLeft: view === 'customer' ? 'staff' : 'customer',
                      ArrowRight: view === 'customer' ? 'staff' : 'customer',
                    };
                    const next = keys[event.key];
                    if (!next) return;
                    event.preventDefault();
                    setView(next);
                    setLive(false);
                    document.getElementById('rd-tab-' + next)?.focus();
                  }}
                  className={`inline-flex min-h-[48px] items-center rounded-full border px-6 text-[15px] font-semibold outline-none transition-colors duration-300 ease-brand focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 md:text-[16px] ${
                    selected
                      ? 'border-site-ink bg-site-ink text-white'
                      : 'border-site-line-mid bg-white text-site-ink hover:border-site-ink'
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
          <a
            href={RD_DEMO.origin + current.path}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
            className="inline-flex min-h-[48px] items-center text-[15px] font-medium text-site-text-secondary underline-offset-4 outline-none transition-colors duration-300 hover:text-site-accent hover:underline focus-visible:ring-2 focus-visible:ring-site-accent"
          >
            Open in a new tab ↗
          </a>
        </div>

        <p className="mt-4 text-[15px] leading-[1.6] text-site-text-secondary">{current.hint}</p>

        {/* The frame */}
        <div
          ref={frameWrapRef}
          id="rd-demo-panel"
          role="tabpanel"
          aria-labelledby={`rd-tab-${view}`}
          className="relative mt-8 overflow-hidden rounded-[1.5rem] border border-site-line bg-site-surface shadow-[0_30px_80px_-24px_rgba(10,10,15,0.22)] md:rounded-[2rem]"
        >
          {/* Frame bar — says what you're looking at, and hands scrolling back */}
          <div className="flex items-center justify-between gap-4 border-b border-site-line bg-white px-5 py-3 md:px-6">
            <span className="truncate text-[13px] font-medium text-site-text-secondary md:text-[14px]">
              {RD_DEMO.label}
              {current.path}
            </span>
            {live && (
              <button
                type="button"
                ref={doneRef}
                onClick={finish}
                aria-describedby="rd-demo-exit"
                data-cursor="link"
                className="min-h-[44px] shrink-0 rounded-full border border-site-line-mid px-4 py-1.5 text-[13px] font-semibold text-site-ink outline-none transition-colors duration-200 hover:border-site-ink focus-visible:ring-2 focus-visible:ring-site-accent"
              >
                Done
              </button>
            )}
          </div>

          <div className="relative h-[560px] bg-white md:h-[74vh] md:max-h-[820px] md:min-h-[600px]">
            {VIEWS.map((v) =>
              loaded[v.id] ? (
                <iframe
                  key={v.id}
                  src={RD_DEMO.origin + v.path}
                  title={`Restaurant Direct demo — ${v.label}`}
                  hidden={!live || v.id !== view}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  referrerPolicy="no-referrer"
                  className="h-full w-full border-0"
                />
              ) : null,
            )}

            {/* Inert until asked — an active iframe eats the page's scroll. */}
            {!live && (
              <button
                type="button"
                ref={launchRef}
                onClick={start}
                data-cursor="link"
                aria-label={`Use the ${current.label} demo`}
                className="group absolute inset-0 grid h-full w-full place-items-center overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-site-accent"
              >
                <picture>
                  <source media="(max-width: 639px)" srcSet={current.mobilePoster} />
                  <img src={current.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
                </picture>
                <span className="absolute rounded-full bg-site-ink px-7 py-4 text-[15px] font-semibold text-white shadow-lg group-hover:bg-site-accent-hover group-focus-visible:ring-4 group-focus-visible:ring-site-accent md:text-[16px]">
                  {view === 'customer' ? 'Try the customer site' : 'Try the staff console'}
                </span>
              </button>
            )}
          </div>
        </div>

        <p className="mt-5 text-[14px] leading-[1.6] text-site-text-secondary">
          Demo orders stay in this browser. The standard setup is pay on collection. I quote online payments separately.{' '}
          <span id="rd-demo-exit">
            To leave the demo, choose Done. On a keyboard, press Shift+Tab until you’re back at that button.
          </span>
        </p>
      </div>
    </Panel>
  );
}
