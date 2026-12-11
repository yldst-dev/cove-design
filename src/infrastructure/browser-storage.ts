import type { KeyValueStorage } from "@/application/ports"

function getNativeStorage(area: "local" | "session"): Storage | null {
  if (typeof window === "undefined") return null
  try {
    return area === "local" ? window.localStorage : window.sessionStorage
  } catch {
    return null
  }
}

export function createBrowserStorage(area: "local" | "session"): KeyValueStorage {
  return {
    get(key) {
      try {
        return getNativeStorage(area)?.getItem(key) ?? null
      } catch {
        return null
      }
    },
    set(key, value) {
      try {
        getNativeStorage(area)?.setItem(key, value)
      } catch {
        return
      }
    },
    remove(key) {
      try {
        getNativeStorage(area)?.removeItem(key)
      } catch {
        return
      }
    },
  }
}
