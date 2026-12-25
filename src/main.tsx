import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import posthog from 'posthog-js';
import { PostHogProvider } from '@posthog/react';
import { HelmetProvider } from 'react-helmet-async';
import { MotionGlobalConfig } from 'framer-motion';
import ErrorBoundary from './components/layout/ErrorBoundary';
import './styles/design-system.css';
import './index.css';

const posthogKey = import.meta.env.VITE_PUBLIC_POSTHOG_KEY;
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST;

if (posthogKey && posthogHost) {
  // Hold capturing until the visitor accepts cookies (POPIA). CookieConsent opts in.
  let consented = false;
  try {
    consented = localStorage.getItem('sl_consent') === 'granted';
  } catch {
    consented = false;
  }
  posthog.init(posthogKey, {
    api_host: posthogHost,
    defaults: '2025-11-30',
    opt_out_capturing_by_default: !consented,
  });
}

const root = document.getElementById('root')!;

// The build puts each page's finished HTML in #root. createRoot replaces it, so hold the first
// render until the page's code is here: the visitor keeps reading, with no white gap in between.
async function start() {
  // The site owns its own Router, smooth scroll and cursor — see src/site/SiteApp.
  const { default: SiteApp, preloadPage } = await import('./site/SiteApp');
  await preloadPage(window.location.pathname).catch(() => {}); // the render retries it and reports the error

  // What is already on screen must not vanish and animate in again.
  if (root.hasChildNodes()) {
    MotionGlobalConfig.skipAnimations = true;
    setTimeout(() => { MotionGlobalConfig.skipAnimations = false; }, 400);
  }

  const app = (
    <HelmetProvider>
      <SiteApp />
    </HelmetProvider>
  );

  createRoot(root).render(
    <StrictMode>
      <ErrorBoundary>
        {posthogKey && posthogHost ? (
          <PostHogProvider client={posthog}>{app}</PostHogProvider>
        ) : (
          app
        )}
      </ErrorBoundary>
    </StrictMode>
  );
}

// A failed download must not leave a page that looks ready but does nothing.
start().catch((error) => {
  const Fail = () => { throw error; };
  createRoot(root).render(<ErrorBoundary><Fail /></ErrorBoundary>);
});
