import type { Clock, TokenGenerator } from "@/application/ports"

export const webCryptoTokenGenerator: TokenGenerator = {
  randomHex(length) {
    const bytes = new Uint8Array(Math.ceil(length / 2))
    crypto.getRandomValues(bytes)
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"))
      .join("")
      .slice(0, length)
  },
}

export const systemClock: Clock = {
  nowIso: () => new Date().toISOString(),
}
