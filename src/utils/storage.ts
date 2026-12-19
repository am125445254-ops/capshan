export const STORAGE_KEYS = {
  cart: 'atelier_vera_cart',
  wishlist: 'atelier_vera_wishlist',
  orders: 'atelier_vera_orders',
  newsletter: 'atelier_vera_newsletter',
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}
