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
  return `${APP_MOUNT_BASE}${normalized}`;
}
