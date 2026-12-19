export function getItem(key: string): string | null { try { return localStorage.getItem(key) } catch { return null } }
export function setItem(key: string, value: string): void { try { localStorage.setItem(key, value) } catch { /* memory-only fallback */ } }
export function getJSON<T>(key: string): T | null { try { const value = getItem(key); return value ? JSON.parse(value) as T : null } catch { return null } }
export function setJSON(key: string, value: unknown): void { try { setItem(key, JSON.stringify(value)) } catch { /* memory-only fallback */ } }
export function removeItem(key: string): void { try { localStorage.removeItem(key) } catch { /* memory-only fallback */ } }
export function clearChat(): void { removeItem('ns.chat') }
export function removeUserData(): void {
  try { for (const key of Object.keys(localStorage)) if (key.startsWith('ns.')) localStorage.removeItem(key) } catch { /* memory-only fallback */ }
  if ('caches' in globalThis) void caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('nyaysaathi-user')).map(key => caches.delete(key))))
}
