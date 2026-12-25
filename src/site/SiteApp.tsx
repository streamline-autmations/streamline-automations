import { lazy, Suspense, type ComponentType } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import LenisProvider from './providers/LenisProvider';
import ScrollToTop from './components/layout/ScrollToTop';
import SiteLayout from './components/layout/SiteLayout';
import Cursor from './components/craft/Cursor';
import PageTransition, { PAGE_EXIT_EVENT } from './components/craft/PageTransition';
import SiteSEO from './components/SiteSEO';
import CookieConsent from '../components/layout/CookieConsent';
import './styles/site.css';

/** lazy(), except that a page preloaded for the first load renders at once instead of suspending. */
function page(load: () => Promise<{ default: ComponentType }>) {
  let ready: { default: ComponentType } | undefined;
  const now = { then: (done: (m: typeof ready) => void) => done(ready) } as Promise<{ default: ComponentType }>;
  return Object.assign(lazy(() => (ready ? now : load())), {
    preload: () => load().then((m) => { ready = m; }),
  });
}

// Code-split every route (brief §10).
const Home = page(() => import('./pages/Home'));
const Websites = page(() => import('./pages/Websites'));
const Systems = page(() => import('./pages/Systems'));
const Hosting = page(() => import('./pages/Hosting'));
const Portfolio = page(() => import('./pages/Portfolio'));
const About = page(() => import('./pages/About'));
const Contact = page(() => import('./pages/Contact'));
const Blom = page(() => import('./pages/work/Blom'));
const RecklessBear = page(() => import('./pages/work/RecklessBear'));
const CWElectronics = page(() => import('./pages/work/CWElectronics'));
const Ameli = page(() => import('./pages/work/Ameli'));
const JJGlass = page(() => import('./pages/work/JJGlass'));
const AfricanNomad = page(() => import('./pages/work/AfricanNomad'));
const RestaurantDirect = page(() => import('./pages/RestaurantDirect'));
const RestaurantDirectWatch = page(() => import('./pages/RestaurantDirectWatch'));
const Privacy = page(() => import('./pages/Privacy'));
const NotFound = page(() => import('./pages/NotFound'));
// Keep draft code and its imported images out of every production build.
const DraftShowcase = import.meta.env.DEV && DRAFT_SHOWCASES
  ? lazy(() => import('./pages/work/drafts/DraftShowcase'))
  : null;
// Isolated 3D scroll lab (lives outside src/site) — no header/footer/orb
const Lab = page(() => import('../pages/lab/LabPage'));

// The prerendered pages. Anything else shows the normal loading fallback on a first visit.
const FIRST_LOAD: Record<string, { preload: () => Promise<void> }> = {
  '/': Home,
  '/websites': Websites,
  '/systems': Systems,
  '/hosting': Hosting,
  '/portfolio': Portfolio,
  '/about': About,
  '/contact': Contact,
  '/privacy': Privacy,
  '/restaurant-direct': RestaurantDirect,
  '/restaurant-direct/watch': RestaurantDirectWatch,
  '/work/blom': Blom,
  '/work/recklessbear': RecklessBear,
  '/work/cw-electronics': CWElectronics,
  '/work/ameli': Ameli,
  '/work/jj-glass': JJGlass,
  '/work/african-nomad-catalogue': AfricanNomad,
  '/lab': Lab,
};

/** Load the current page's code before the first render, so the prerendered HTML stays up until then. */
// eslint-disable-next-line react-refresh/only-export-components
export const preloadPage = (pathname: string) =>
  (FIRST_LOAD[pathname.replace(/(.)\/$/, '$1')] ?? NotFound).preload();

/** Animated route swap — ink wipe between pages, keyed by pathname. */
function AnimatedRoutes() {
  const location = useLocation();
  const t = (el: React.ReactNode) => <PageTransition>{el}</PageTransition>;

  return (
    // onExitComplete: the old page is now fully under the ink curtain — tell
    // ScrollToTop it's safe to reset the scroll position.
    <AnimatePresence mode="wait" onExitComplete={() => window.dispatchEvent(new Event(PAGE_EXIT_EVENT))}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={t(<Home />)} />
        <Route path="/websites" element={t(<Websites />)} />
        <Route path="/systems" element={t(<Systems />)} />
        <Route path="/hosting" element={t(<Hosting />)} />
        <Route path="/portfolio" element={t(<Portfolio />)} />
        <Route path="/about" element={t(<About />)} />
        <Route path="/contact" element={t(<Contact />)} />
        <Route path="/privacy" element={t(<Privacy />)} />
        <Route path="/restaurant-direct" element={t(<RestaurantDirect />)} />
        <Route path="/restaurant-direct/watch" element={t(<RestaurantDirectWatch />)} />

        {/* Case studies */}
        <Route path="/work/blom" element={t(<Blom />)} />
        <Route path="/work/recklessbear" element={t(<RecklessBear />)} />
        <Route path="/work/cw-electronics" element={t(<CWElectronics />)} />
        <Route path="/work/ameli" element={t(<Ameli />)} />
        <Route path="/work/jj-glass" element={t(<JJGlass />)} />

        <Route path="/work/african-nomad-catalogue" element={t(<AfricanNomad />)} />
        {DraftShowcase && (
          <Route path="/work/african-nomad-gift-issuing" element={t(<DraftShowcase />)} />
        )}

        {/* Keep legacy portfolio slugs alive */}
        <Route path="/portfolio/blom-cosmetics" element={<Navigate to="/work/blom" replace />} />
        <Route path="/portfolio/recklessbear" element={<Navigate to="/work/recklessbear" replace />} />
        <Route path="/portfolio/cw-electronics" element={<Navigate to="/work/cw-electronics" replace />} />
        <Route path="/portfolio/ameli" element={<Navigate to="/work/ameli" replace />} />

        <Route path="*" element={t(<NotFound />)} />
      </Routes>
    </AnimatePresence>
  );
}

/**
 * Shell — routes /lab to the isolated 3D scroll test (no SiteLayout chrome —
 * it owns its own scroll via drei ScrollControls). Everything else gets the
 * normal header/content/footer tree.
 */
function Shell() {
  const { pathname } = useLocation();

  if (pathname === '/lab') {
    return (
      <>
        <SiteSEO />
        <Suspense fallback={<div className="min-h-[100svh] bg-site-ink" />}>
          <Lab />
        </Suspense>
      </>
    );
  }

  return (
    <>
      <SiteSEO />
      <SiteLayout>
        <Suspense fallback={<div className="min-h-[100svh] bg-white" />}>
          <AnimatedRoutes />
        </Suspense>
      </SiteLayout>
      <CookieConsent />
    </>
  );
}

/**
 * SiteApp — root of the v2 (white-minimal, Cuberto-calibrated) site. Owns its
 * own Router + smooth-scroll provider + custom cursor, fully decoupled from the
 * legacy app. Mounted by App.tsx when VITE_SITE_V2 === 'true'.
 */
export default function SiteApp() {
  return (
    // reducedMotion="user" makes every Framer Motion component honour
    // prefers-reduced-motion automatically — transforms/layout animations are
    // skipped, opacity fades still run. One switch for the whole v2 app.
    <MotionConfig reducedMotion="user">
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LenisProvider>
          <ScrollToTop />
          <Cursor />
          <Shell />
        </LenisProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
