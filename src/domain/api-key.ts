export type ApiKeyStatus = "active" | "revoked"

export type ApiKey = {
  id: string
  name: string
  prefix: string
  status: ApiKeyStatus
  createdAt: string
  lastUsedAt?: string
  revokedAt?: string
}

export type RevealedApiKey = {
  id: string
  name: string
  prefix: string
  secret: string
}

export const API_KEY_PREFIX = "cove_live_"

export const INITIAL_API_KEYS: readonly ApiKey[] = [
  {
    id: "key-1",
    name: "telegram-bot",
    prefix: "cove_live_84a9",
    status: "active",
    createdAt: "2026-12-10T09:15:00+09:00",
    lastUsedAt: "2026-12-12T01:20:00+09:00",
  },
  {
    id: "key-2",
    name: "local-cli",
    prefix: "cove_live_31f2",
    status: "active",
    createdAt: "2026-12-08T18:40:00+09:00",
    lastUsedAt: "2026-12-11T22:05:00+09:00",
  },
  {
    id: "key-3",
    name: "staging-worker",
    prefix: "cove_live_09c4",
    status: "revoked",
    createdAt: "2026-11-29T14:10:00+09:00",
    lastUsedAt: "2026-12-03T11:30:00+09:00",
    revokedAt: "2026-12-04T09:00:00+09:00",
  },
]

export function buildKeyMaterial(tokenHex: string): { prefix: string; secret: string } {
  return {
    prefix: `${API_KEY_PREFIX}${tokenHex.slice(0, 4)}`,
    secret: `${API_KEY_PREFIX}${tokenHex}`,
  }
}

export function createApiKeyEntry(
  keys: readonly ApiKey[],
  input: { id: string; name: string; tokenHex: string; createdAt: string },
): { keys: ApiKey[]; revealed: RevealedApiKey } {
  const trimmedName = input.name.trim()
  if (!trimmedName) {
    throw new Error("키 이름이 비어 있습니다.")
  }
  const { prefix, secret } = buildKeyMaterial(input.tokenHex)
  const entry: ApiKey = {
    id: input.id,
    name: trimmedName,
    prefix,
    status: "active",
    createdAt: input.createdAt,
  }
  return {
    keys: [entry, ...keys],
    revealed: { id: entry.id, name: entry.name, prefix, secret },
  }
}

export function rotateApiKeyEntry(
  keys: readonly ApiKey[],
  targetId: string,
  tokenHex: string,
): { keys: ApiKey[]; revealed: RevealedApiKey } | null {
  const target = keys.find((key) => key.id === targetId && key.status === "active")
  if (!target) return null
  const { prefix, secret } = buildKeyMaterial(tokenHex)
  return {
    keys: keys.map((key) => (key.id === targetId ? { ...key, prefix } : key)),
    revealed: { id: target.id, name: target.name, prefix, secret },
  }
}

export function revokeApiKeyEntry(
  keys: readonly ApiKey[],
  targetId: string,
  revokedAt: string,
): ApiKey[] {
  return keys.map((key) =>
    key.id === targetId ? { ...key, status: "revoked", revokedAt } : key,
  )
}

export function removeApiKeyEntry(keys: readonly ApiKey[], targetId: string): ApiKey[] {
  return keys.filter((key) => key.id !== targetId)
}

export function purgeRevokedApiKeys(keys: readonly ApiKey[]): {
  keys: ApiKey[]
  removedCount: number
} {
  const remaining = keys.filter((key) => key.status !== "revoked")
  return {
    keys: remaining,
    removedCount: keys.length - remaining.length,
  }
}

export function partitionApiKeys(keys: readonly ApiKey[]): {
  active: ApiKey[]
  revoked: ApiKey[]
} {
  const active: ApiKey[] = []
  const revoked: ApiKey[] = []
  for (const key of keys) {
    if (key.status === "active") {
      active.push(key)
    } else {
      revoked.push(key)
    }
  }
  return { active, revoked }
}
