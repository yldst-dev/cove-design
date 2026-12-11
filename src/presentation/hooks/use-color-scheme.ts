import { useEffect, useState } from "react"

import type { ThemePreferenceService } from "@/application/preferences-service"
import { resolveColorScheme, type ColorSchemeMode } from "@/domain/theme"
import { appServices } from "@/infrastructure/container"

export function useColorScheme(service: ThemePreferenceService = appServices.themePreference) {
  const [mode, setModeState] = useState<ColorSchemeMode>(() => service.read())
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  )

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)")
    const sync = () => setSystemDark(query.matches)
    sync()
    query.addEventListener("change", sync)
    return () => query.removeEventListener("change", sync)
  }, [])

  const resolved = resolveColorScheme(mode, systemDark)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", resolved === "dark")
  }, [resolved])

  const setMode = (next: ColorSchemeMode) => {
    setModeState(next)
    service.save(next)
  }

  const cycle = () => {
    setModeState((current) => service.cycle(current))
  }

  return { mode, resolved, setMode, cycle }
}
