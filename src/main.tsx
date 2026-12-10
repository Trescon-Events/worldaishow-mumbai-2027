import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { APP_MOUNT_BASE } from './utils/assetUrl';

declare const __APP_BUILD_ID__: string;

// Auto-bypass stale browser-cached index.html on GitHub Pages after a new deploy
if (!import.meta.env.DEV && typeof window !== 'undefined') {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.has('_v')) {
      params.delete('_v');
      const nextSearch = params.toString();
      const cleanUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState(null, '', cleanUrl);
    }

    const currentBuild = typeof __APP_BUILD_ID__ === 'string' ? __APP_BUILD_ID__ : '';
    if (currentBuild) {
      fetch(`${APP_MOUNT_BASE}version.json?_t=${Date.now()}`, { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { build?: string } | null) => {
          const latestBuild = data?.build;
          if (
            latestBuild &&
            latestBuild !== currentBuild &&
            window.sessionStorage.getItem('wais_reloaded_for') !== latestBuild
          ) {
            window.sessionStorage.setItem('wais_reloaded_for', latestBuild);
            const url = new URL(window.location.href);
            url.searchParams.set('_v', latestBuild);
            window.location.replace(url.toString());
          }
        })
        .catch(() => {});
    }
  } catch {
    // Ignore storage/network restrictions
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
