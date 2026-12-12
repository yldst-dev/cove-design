import { useEffect, useState } from "react"

import type { RadiusPreferenceService } from "@/application/preferences-service"
import { DEFAULT_RADIUS_PRESET, type RadiusPresetId } from "@/domain/radius"
import { appServices } from "@/infrastructure/container"

export function useRadiusPreset(
  service: RadiusPreferenceService = appServices.radiusPreference,
) {
  const [preset, setPresetState] = useState<RadiusPresetId>(() => service.read())

  useEffect(() => {
    if (preset === DEFAULT_RADIUS_PRESET) {
      document.documentElement.removeAttribute("data-radius")
      return
    }
    document.documentElement.dataset.radius = preset
  }, [preset])

  const setPreset = (next: RadiusPresetId) => {
    setPresetState(next)
    service.save(next)
  }

  return { preset, setPreset }
}
