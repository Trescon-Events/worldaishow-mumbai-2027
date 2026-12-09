declare const __APP_BUILD_ID__: string;

const ASSET_CACHE_TAG =
  typeof __APP_BUILD_ID__ === 'string' && __APP_BUILD_ID__.length > 0
    ? __APP_BUILD_ID__
    : '';

function detectMountBase(): string {
  if (import.meta.env.DEV) {
    return import.meta.env.BASE_URL || '/';
  }
  if (import.meta.env.BASE_URL && import.meta.env.BASE_URL !== './') {
    return import.meta.env.BASE_URL.endsWith('/')
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`;
  }
  try {
    const resolved = new URL('../', import.meta.url).pathname;
    return resolved.endsWith('/') ? resolved : `${resolved}/`;
  } catch {
    return '/';
  }
}

export const APP_MOUNT_BASE = detectMountBase();

export function assetUrl(path: string): string {
  if (!path || /^(https?:|data:|blob:|\/\/)/.test(path)) {
    return path;
  }
  const normalized = path.replace(/^\/mumbai\/enterprise\//i, '/').replace(/^\/+/, '');
  const resolved = `${APP_MOUNT_BASE}${normalized}`;
  if (
    !import.meta.env.DEV &&
    ASSET_CACHE_TAG &&
    !resolved.includes('?') &&
    !/\.(mp4|webm|mov|m3u8)$/i.test(resolved)
  ) {
    return `${resolved}?v=${ASSET_CACHE_TAG}`;
  }
  return resolved;
}
