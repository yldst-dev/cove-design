import { useState } from "react"

import type { TabPreferenceService } from "@/application/preferences-service"
import type { GuideTabId } from "@/domain/guide"
import { appServices } from "@/infrastructure/container"

export function useGuideTab(service: TabPreferenceService = appServices.tabPreference) {
  const [tab, setTab] = useState<GuideTabId>(() => service.read())

  const selectTab = (next: GuideTabId) => {
    setTab(next)
    service.save(next)
  }

  return { tab, selectTab }
}
