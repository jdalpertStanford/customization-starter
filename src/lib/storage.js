const NAMESPACE = 'flashfocus:';

export function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(NAMESPACE + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (_e) {
    return fallback;
  }
}

export function write(key, value) {
  try {
    window.localStorage.setItem(NAMESPACE + key, JSON.stringify(value));
  } catch (_e) {
    /* quota exceeded or unavailable — swallow */
  }
}

export function remove(key) {
  try {
    window.localStorage.removeItem(NAMESPACE + key);
  } catch (_e) { /* ignore */ }
}
