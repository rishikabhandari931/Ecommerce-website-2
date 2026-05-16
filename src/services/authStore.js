const AUTH_KEY = "plantStore_auth_v1";

function readAuth() {
  try {
    const raw = window.localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeAuth(auth) {
  window.localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
}

function clearAuth() {
  window.localStorage.removeItem(AUTH_KEY);
}

export function getCurrentUser() {
  const auth = readAuth();
  if (!auth || !auth.username) return null;
  return { username: String(auth.username) };
}

export function isLoggedIn() {
  return Boolean(getCurrentUser());
}

export function login(username, password) {
  const u = String(username ?? "").trim();
  const p = String(password ?? "");
  if (!u) return { ok: false, error: "Username is required." };
  if (!p) return { ok: false, error: "Password is required." };

  // Demo auth: accepts any non-empty username/password.
  writeAuth({ username: u, loggedInAt: Date.now() });
  return { ok: true };
}

export function logout() {
  clearAuth();
}
