import { createApiKeyService } from "@/application/api-key-service"
import {
  createRadiusPreferenceService,
  createTabPreferenceService,
  createThemePreferenceService,
} from "@/application/preferences-service"
import { browserClipboard } from "@/infrastructure/browser-clipboard"
import { createBrowserStorage } from "@/infrastructure/browser-storage"
import { systemClock, webCryptoTokenGenerator } from "@/infrastructure/web-crypto"

export const appServices = {
  apiKeys: createApiKeyService({
    tokens: webCryptoTokenGenerator,
    clock: systemClock,
  }),
  themePreference: createThemePreferenceService(createBrowserStorage("local")),
  radiusPreference: createRadiusPreferenceService(createBrowserStorage("local")),
  tabPreference: createTabPreferenceService(createBrowserStorage("session")),
  clipboard: browserClipboard,
} as const
