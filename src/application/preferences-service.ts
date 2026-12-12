import { parseGuideTabId, type GuideTabId } from "../domain/guide.ts"
import {
  DEFAULT_RADIUS_PRESET,
  parseRadiusPreset,
  type RadiusPresetId,
} from "../domain/radius.ts"
import { nextColorSchemeMode, parseColorSchemeMode, type ColorSchemeMode } from "../domain/theme.ts"
import type { KeyValueStorage } from "./ports.ts"

export const THEME_STORAGE_KEY = "cove-design-theme"
export const TAB_STORAGE_KEY = "cove-design-tab"
export const RADIUS_STORAGE_KEY = "cove-design-radius"

export type ThemePreferenceService = {
  read(): ColorSchemeMode
  save(mode: ColorSchemeMode): void
  cycle(current: ColorSchemeMode): ColorSchemeMode
}

export function createThemePreferenceService(storage: KeyValueStorage): ThemePreferenceService {
  const save = (mode: ColorSchemeMode) => {
    if (mode === "system") {
      storage.remove(THEME_STORAGE_KEY)
      return
    }
    storage.set(THEME_STORAGE_KEY, mode)
  }

  return {
    read: () => parseColorSchemeMode(storage.get(THEME_STORAGE_KEY)),
    save,
    cycle(current) {
      const next = nextColorSchemeMode(current)
      save(next)
      return next
    },
  }
}

export type TabPreferenceService = {
  read(): GuideTabId
  save(tab: GuideTabId): void
}

export function createTabPreferenceService(storage: KeyValueStorage): TabPreferenceService {
  return {
    read: () => parseGuideTabId(storage.get(TAB_STORAGE_KEY)),
    save: (tab) => storage.set(TAB_STORAGE_KEY, tab),
  }
}

export type RadiusPreferenceService = {
  read(): RadiusPresetId
  save(preset: RadiusPresetId): void
}

export function createRadiusPreferenceService(storage: KeyValueStorage): RadiusPreferenceService {
  return {
    read: () => parseRadiusPreset(storage.get(RADIUS_STORAGE_KEY)),
    save: (preset) => {
      if (preset === DEFAULT_RADIUS_PRESET) {
        storage.remove(RADIUS_STORAGE_KEY)
        return
      }
      storage.set(RADIUS_STORAGE_KEY, preset)
    },
  }
}
