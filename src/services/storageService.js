const prefix = import.meta.env?.VITE_STORAGE_PREFIX || 'cpns-cat-2026';
export const DATABASE_KEY = `${prefix}:database:v2`;
export const AUTH_SESSION_KEY = `${prefix}:session:v1`;

export function readStorage(key, storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function writeStorage(key, value, storage = globalThis.localStorage) {
  try {
    storage?.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    if (error?.name === 'QuotaExceededError') {
      throw new Error('Penyimpanan browser penuh. Ekspor data, lalu hapus data yang tidak diperlukan.');
    }
    throw new Error('Browser tidak mengizinkan penyimpanan lokal untuk aplikasi ini.');
  }
}

export function removeStorage(key, storage = globalThis.localStorage) {
  try {
    storage?.removeItem(key);
  } catch {
    // Private browsing policies can disable storage; callers surface that state.
  }
}

export function storagePrefix() {
  return prefix;
}
