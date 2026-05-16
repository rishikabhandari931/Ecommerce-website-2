const STORAGE_KEY = "🛒";

function readCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(items) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function getCartItems() {
  return readCart();
}

export function setCartItems(items) {
  writeCart(items);
}

export function clearCart() {
  window.localStorage.removeItem(STORAGE_KEY);
  return [];
}

export function addToCartItem(product) {
  const items = readCart();
  const id = Number(product?.id);

  if (!Number.isFinite(id)) return items;

  const index = items.findIndex((x) => Number(x.id) === id);
  if (index >= 0) {
    items[index] = { ...items[index], qty: (items[index].qty ?? 1) + 1 };
  } else {
    items.push({
      id,
      name: String(product?.name ?? ""),
      price: Number(product?.price ?? 0),
      image: String(product?.image ?? ""),
      qty: 1,
    });
  }
  writeCart(items);
  return items;
}

export function removeFromCartItem(id) {
  const items = readCart().filter((x) => Number(x.id) !== Number(id));
  writeCart(items);
  return items;
}

export function setCartQty(id, qty) {
  const items = readCart()
    .map((x) => {
      if (Number(x.id) !== Number(id)) return x;
      const nextQty = Math.max(0, Number(qty ?? 0));
      return { ...x, qty: nextQty };
    })
    .filter((x) => (x.qty ?? 0) > 0);

  writeCart(items);
  return items;
}
