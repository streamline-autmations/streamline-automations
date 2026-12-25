import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { useLenis } from '../../providers/LenisProvider';
import { PAGE_EXIT_EVENT } from '../craft/PageTransition';
import { focusSection } from '../../lib/focusSection';

/**
 * Resets scroll to the top on every route change. Drives Lenis directly when
 * it's active (smooth-scroll owns the scroll position), with a native fallback.
 *
 * Waits for the page transition: resetting the instant the pathname changes
 * made the outgoing page visibly jump to its own top while it was still on
 * screen. With motion allowed, the reset runs once PageTransition's ink
 * curtain has fully covered the old page (PAGE_EXIT_EVENT), with a timeout
 * fallback. The first page load and reduced-motion (no curtain) reset at once.
 *
 * Hash-aware: a deep link like /restaurant-direct#review lands on that section
 * instead of the top, and moves keyboard focus to its heading. The target may
 * not exist yet (routes are lazy) and pinned sections above it keep growing the
 * page, so the hold keeps re-landing until its position stops changing.
 *
 * A single scrollTo(0,0) isn't enough on its own: the incoming route is
 * lazy-loaded and often still growing (images decoding, web fonts swapping,
 * GSAP-pinned sections measuring) for a few hundred ms after it mounts —
 * especially on slower mobile connections. If that growth happens after the
 * one-shot reset, the page ends up sitting mid-scroll despite this component
 * having "already" run. So the reset holds the top for a short window,
 * re-asserting scrollY 0 every frame, and only stops early if the visitor
 * actually scrolls or touches the screen themselves.
 */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const lenis = useLenis();
  // Lenis starts after the first render, so a running hold must read it live.
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;
  const reduced = useReducedMotion();
  const firstRun = useRef(true);
  const lastPath = useRef(pathname);

  // Without this the browser re-imposes its own remembered scroll offset for
  // a URL on back/forward nav (and sometimes on reload) after this component
  // has already reset it — so the page still lands mid-scroll despite the
  // logic below running correctly.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      const prev = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      return () => {
        window.history.scrollRestoration = prev;
      };
    }
  }, []);

  useEffect(() => {
    const targetId = hash ? hash.slice(1) : '';
    const routeChanged = lastPath.current !== pathname;
    lastPath.current = pathname;
    let stopHold: (() => void) | undefined;

    const go = (el: HTMLElement) => {
      if (lenisRef.current) {
        // Lenis already includes the target’s CSS scroll margin in its destination.
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop);
        lenisRef.current.scrollTo(el, { offset: margin ? 0 : -80, immediate: true, force: true });
      } else {
        // Lenis can initialise during the first render and stop a native smooth scroll.
        el.scrollIntoView({ behavior: 'instant' });
      }
    };

    // Runs `step` every frame until it returns false, so a late-arriving image,
    // font swap or GSAP measurement that grows the page can't leave it sitting
    // mid-scroll. Stops the instant the visitor scrolls/touches/uses a key.
    const hold = (step: (elapsed: number) => boolean) => {
      let cancelled = false;
      const release = () => {
        cancelled = true;
        window.removeEventListener('wheel', release);
        window.removeEventListener('touchstart', release);
        window.removeEventListener('pointerdown', release);
        window.removeEventListener('keydown', release);
      };
      window.addEventListener('wheel', release, { passive: true, once: true });
      window.addEventListener('touchstart', release, { passive: true, once: true });
      window.addEventListener('pointerdown', release, { once: true });
      window.addEventListener('keydown', release, { once: true });

      const start = performance.now();
      const tick = () => {
        if (cancelled) return;
        if (step(performance.now() - start)) requestAnimationFrame(tick);
        else release();
      };
      tick();

      return release;
    };

    const HOLD_MS = 700;
    const holdAtTop = (elapsed: number) => {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
      return elapsed < HOLD_MS;
    };

    const SETTLED_MS = 1500;
    const GIVE_UP_MS = 10000;
    let target: HTMLElement | null = null;
    let targetTop = 0;
    let movedAt = 0;
    const holdAtTarget = (elapsed: number) => {
      const el = document.getElementById(targetId);
      const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
      if (!el || el !== target || Math.abs(top - targetTop) > 1) movedAt = elapsed;
      if (el && el !== target) focusSection(el);
      target = el;
      targetTop = top;
      if (el) go(el);
      return elapsed - movedAt < SETTLED_MS && elapsed < GIVE_UP_MS;
    };

    // The prerendered page is readable before this runs, so a visitor may have scrolled already.
    const alreadyReading = firstRun.current && window.scrollY > 0;

    const run = () => {
      if (!targetId && alreadyReading) return;
      stopHold = hold(targetId ? holdAtTarget : holdAtTop);
    };

    // Same-page hash change, first load, or no curtain: act immediately.
    const waitForCurtain = routeChanged && !firstRun.current && !reduced;
    firstRun.current = false;
    if (!waitForCurtain) {
      run();
      return () => stopHold?.();
    }

    let done = false;
    const onExit = () => {
      if (done) return;
      done = true;
      run();
    };
    window.addEventListener(PAGE_EXIT_EVENT, onExit, { once: true });
    const fallback = setTimeout(onExit, 1000);
    return () => {
      window.removeEventListener(PAGE_EXIT_EVENT, onExit);
      clearTimeout(fallback);
      stopHold?.();
    };
    // `key` re-runs this when the same hash link is used twice. `reduced` is left
    // out: changing the motion setting must not move the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash, key]);

  return null;
}
