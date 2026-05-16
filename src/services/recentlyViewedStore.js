const STORAGE_KEY = "plantStore_recently_viewed_v1";
const MAX_ITEMS = 6;

function readRecentlyViewed() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRecentlyViewed(items) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function getRecentlyViewedItems() {
  return readRecentlyViewed();
}

export function addRecentlyViewed(product) {
  if (!product || !Number.isFinite(Number(product.id))) return readRecentlyViewed();

  const id = Number(product.id);
  const existing = readRecentlyViewed();

  const next = [
    { id, name: String(product.name ?? ""), price: Number(product.price ?? 0), image: String(product.image ?? "") },
    ...existing.filter((x) => Number(x.id) !== id),
  ].slice(0, MAX_ITEMS);

  writeRecentlyViewed(next);
  return next;
}

export function clearRecentlyViewed() {
  window.localStorage.removeItem(STORAGE_KEY);
  return [];
}
