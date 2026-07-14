/** LocalStorage 封装 — 自动 JSON 序列化 + try-catch */

export const storage = {
  get<T>(key: string, fallback?: T): T | null {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : (fallback ?? null)
    } catch {
      return fallback ?? null
    }
  },

  set(key: string, value: unknown) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.warn('[storage] set failed:', e)
    }
  },

  remove(key: string) {
    try { localStorage.removeItem(key) } catch { /* */ }
  },

  clear() {
    try { localStorage.clear() } catch { /* */ }
  },
}
