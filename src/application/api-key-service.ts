import {
  createApiKeyEntry,
  purgeRevokedApiKeys,
  removeApiKeyEntry,
  revokeApiKeyEntry,
  rotateApiKeyEntry,
  type ApiKey,
  type RevealedApiKey,
} from "../domain/api-key.ts"
import type { Clock, TokenGenerator } from "./ports.ts"

export type ApiKeyService = {
  create(keys: readonly ApiKey[], name: string): { keys: ApiKey[]; revealed: RevealedApiKey }
  rotate(keys: readonly ApiKey[], targetId: string): { keys: ApiKey[]; revealed: RevealedApiKey } | null
  revoke(keys: readonly ApiKey[], targetId: string): ApiKey[]
  remove(keys: readonly ApiKey[], targetId: string): ApiKey[]
  purgeRevoked(keys: readonly ApiKey[]): { keys: ApiKey[]; removedCount: number }
}

export function createApiKeyService(deps: {
  tokens: TokenGenerator
  clock: Clock
}): ApiKeyService {
  return {
    create(keys, name) {
      return createApiKeyEntry(keys, {
        id: `key-${deps.tokens.randomHex(6)}`,
        name,
        tokenHex: deps.tokens.randomHex(24),
        createdAt: deps.clock.nowIso(),
      })
    },
    rotate(keys, targetId) {
      return rotateApiKeyEntry(keys, targetId, deps.tokens.randomHex(24))
    },
    revoke(keys, targetId) {
      return revokeApiKeyEntry(keys, targetId, deps.clock.nowIso())
    },
    remove(keys, targetId) {
      return removeApiKeyEntry(keys, targetId)
    },
    purgeRevoked(keys) {
      return purgeRevokedApiKeys(keys)
    },
  }
}
