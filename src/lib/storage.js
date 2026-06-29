const STORAGE_KEY = "unsent.letters";

/**
 * Read all persisted letters.
 * Safe against corrupt JSON, missing keys, and private-mode access errors.
 * @returns {Array<{id: string, name: string, body: string, createdAt: number}>}
 */
export function loadLetters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

/**
 * Persist the full set of letters.
 * Private-mode / quota errors are swallowed so the UI never breaks.
 * @param {Array} letters
 */
export function saveLetters(letters) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(letters));
  } catch {
    // Storage may be unavailable (private mode, quota). Fail quietly.
  }
}

/**
 * Generate a unique id, preferring the native crypto UUID.
 * @returns {string}
 */
export function newId() {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
  } catch {
    // Fall through to manual fallback.
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
