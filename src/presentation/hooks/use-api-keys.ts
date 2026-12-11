import { useMemo, useState } from "react"

import type { ApiKeyService } from "@/application/api-key-service"
import {
  INITIAL_API_KEYS,
  partitionApiKeys,
  type ApiKey,
  type RevealedApiKey,
} from "@/domain/api-key"
import { appServices } from "@/infrastructure/container"

export type ApiKeysController = {
  active: ApiKey[]
  revoked: ApiKey[]
  revealed: RevealedApiKey | null
  createKey(name: string): RevealedApiKey | null
  rotateKey(target: ApiKey): RevealedApiKey | null
  revokeKey(target: ApiKey): void
  removeKey(target: ApiKey): void
  purgeRevoked(): number
  dismissRevealed(): void
}

export function useApiKeys(service: ApiKeyService = appServices.apiKeys): ApiKeysController {
  const [keys, setKeys] = useState<ApiKey[]>(() => [...INITIAL_API_KEYS])
  const [revealed, setRevealed] = useState<RevealedApiKey | null>(null)

  const { active, revoked } = useMemo(() => partitionApiKeys(keys), [keys])

  const createKey = (name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return null
    const result = service.create(keys, trimmed)
    setKeys(result.keys)
    setRevealed(result.revealed)
    return result.revealed
  }

  const rotateKey = (target: ApiKey) => {
    const result = service.rotate(keys, target.id)
    if (!result) return null
    setKeys(result.keys)
    setRevealed(result.revealed)
    return result.revealed
  }

  const revokeKey = (target: ApiKey) => {
    setKeys((current) => service.revoke(current, target.id))
    setRevealed((current) => (current?.id === target.id ? null : current))
  }

  const removeKey = (target: ApiKey) => {
    setKeys((current) => service.remove(current, target.id))
  }

  const purgeRevoked = () => {
    const result = service.purgeRevoked(keys)
    setKeys(result.keys)
    return result.removedCount
  }

  const dismissRevealed = () => {
    setRevealed(null)
  }

  return {
    active,
    revoked,
    revealed,
    createKey,
    rotateKey,
    revokeKey,
    removeKey,
    purgeRevoked,
    dismissRevealed,
  }
}
