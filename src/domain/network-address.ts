export type ParsedListenAddress = {
  host: string
  port: string
}

export function parseListenAddress(listen: string): ParsedListenAddress {
  const raw = listen.trim()
  if (raw.startsWith("[")) {
    const closeIndex = raw.indexOf("]")
    if (closeIndex !== -1) {
      const host = raw.slice(1, closeIndex)
      const tail = raw.slice(closeIndex + 1)
      const port = tail.startsWith(":") ? tail.slice(1) : ""
      return { host, port }
    }
  }

  const firstColon = raw.indexOf(":")
  const lastColon = raw.lastIndexOf(":")
  if (firstColon === -1) return { host: raw, port: "" }
  if (firstColon !== lastColon) return { host: raw, port: "" }

  return { host: raw.slice(0, lastColon), port: raw.slice(lastColon + 1) }
}

export function isWildcardHost(listen: string): boolean {
  const { host } = parseListenAddress(listen)
  return host === "0.0.0.0" || host === "::"
}

export function isLoopbackListen(listen: string): boolean {
  const { host } = parseListenAddress(listen)
  const normalized = host.toLowerCase()
  return normalized === "localhost" || normalized === "::1" || normalized.startsWith("127.")
}

export function isExternalListen(listen: string): boolean {
  const trimmed = listen.trim()
  return trimmed !== "" && !isLoopbackListen(trimmed)
}

export function apiBaseURL(listen: string): string {
  const { host, port } = parseListenAddress(listen)
  const shown = isWildcardHost(listen) ? "서버-주소" : host.includes(":") ? `[${host}]` : host
  return port ? `http://${shown}:${port}/v1` : `http://${shown}/v1`
}
