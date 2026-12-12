import assert from "node:assert/strict"
import test from "node:test"

import { INITIAL_API_KEYS } from "../domain/api-key.ts"
import { createApiKeyService } from "./api-key-service.ts"
import type { KeyValueStorage } from "./ports.ts"
import {
  RADIUS_STORAGE_KEY,
  TAB_STORAGE_KEY,
  THEME_STORAGE_KEY,
  createRadiusPreferenceService,
  createTabPreferenceService,
  createThemePreferenceService,
} from "./preferences-service.ts"

function createMemoryStorage(): KeyValueStorage {
  const map = new Map<string, string>()
  return {
    get: (key) => map.get(key) ?? null,
    set: (key, value) => {
      map.set(key, value)
    },
    remove: (key) => {
      map.delete(key)
    },
  }
}

test("api key service orchestrates creation, rotation, revocation, and purge with ports", () => {
  let step = 0
  const service = createApiKeyService({
    tokens: {
      randomHex: (length) => {
        step += 1
        return String(step).repeat(length).slice(0, length)
      },
    },
    clock: { nowIso: () => "2026-12-12T05:00:00.000Z" },
  })

  const created = service.create(INITIAL_API_KEYS, "ci-runner")
  assert.equal(created.keys[0].id, "key-111111")
  assert.equal(created.keys[0].createdAt, "2026-12-12T05:00:00.000Z")
  assert.equal(created.revealed.secret, `cove_live_${"2".repeat(24)}`)

  const rotated = service.rotate(created.keys, "key-111111")
  assert.ok(rotated)
  assert.equal(rotated.revealed.prefix, "cove_live_3333")

  const revoked = service.revoke(rotated.keys, "key-111111")
  assert.equal(revoked[0].status, "revoked")
  assert.equal(revoked[0].revokedAt, "2026-12-12T05:00:00.000Z")

  const purged = service.purgeRevoked(revoked)
  assert.equal(purged.removedCount, 2)
  assert.equal(purged.keys.length, 2)
})

test("theme and tab preference services persist and restore safely", () => {
  const storage = createMemoryStorage()
  const theme = createThemePreferenceService(storage)
  const tabs = createTabPreferenceService(storage)

  assert.equal(theme.read(), "system")
  assert.equal(theme.cycle("system"), "light")
  assert.equal(storage.get(THEME_STORAGE_KEY), "light")
  assert.equal(theme.cycle("light"), "dark")
  assert.equal(storage.get(THEME_STORAGE_KEY), "dark")
  assert.equal(theme.cycle("dark"), "system")
  assert.equal(storage.get(THEME_STORAGE_KEY), null)

  assert.equal(tabs.read(), "tokens")
  tabs.save("forms")
  assert.equal(storage.get(TAB_STORAGE_KEY), "forms")
  assert.equal(tabs.read(), "forms")

  const radius = createRadiusPreferenceService(storage)
  assert.equal(radius.read(), "pill")
  radius.save("balanced")
  assert.equal(storage.get(RADIUS_STORAGE_KEY), "balanced")
  assert.equal(radius.read(), "balanced")
  radius.save("pill")
  assert.equal(storage.get(RADIUS_STORAGE_KEY), null)
  assert.equal(radius.read(), "pill")
})
