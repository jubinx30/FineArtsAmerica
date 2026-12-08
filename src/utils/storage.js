const STORAGE_KEYS = {
  ARTWORKS: 'gallery_app_artworks_v1',
  CART: 'gallery_app_cart_v1',
  FAVORITES: 'gallery_app_favorites_v1',
  ORDERS: 'gallery_app_orders_v1',
  PROFILE: 'gallery_app_profile_v1',
  ONBOARDED: 'gallery_app_onboarded_v1',
};

export function loadState(key, fallback) {
  try {
    const storageKey = STORAGE_KEYS[key] || key;
    const raw = localStorage.getItem(storageKey);
    if (!raw || raw === 'null') return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveState(key, value) {
  try {
    const storageKey = STORAGE_KEYS[key] || key;
    localStorage.setItem(storageKey, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
