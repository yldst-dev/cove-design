export type ColorSchemeMode = "system" | "light" | "dark"
export type ResolvedColorScheme = "light" | "dark"

export function parseColorSchemeMode(value: string | null | undefined): ColorSchemeMode {
  if (value === "light" || value === "dark") return value
  return "system"
}

export function resolveColorScheme(
  mode: ColorSchemeMode,
  systemDark: boolean,
): ResolvedColorScheme {
  if (mode === "system") return systemDark ? "dark" : "light"
  return mode
}

export function nextColorSchemeMode(mode: ColorSchemeMode): ColorSchemeMode {
  if (mode === "system") return "light"
  if (mode === "light") return "dark"
  return "system"
}
