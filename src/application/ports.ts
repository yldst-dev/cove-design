export interface KeyValueStorage {
  get(key: string): string | null
  set(key: string, value: string): void
  remove(key: string): void
}

export interface TokenGenerator {
  randomHex(length: number): string
}

export interface Clock {
  nowIso(): string
}

export interface ClipboardPort {
  copyText(text: string): Promise<boolean>
}
