import type { ClipboardPort } from "@/application/ports"

function legacyCopy(text: string): boolean {
  if (typeof document === "undefined") return false
  const area = document.createElement("textarea")
  area.value = text
  area.setAttribute("readonly", "")
  area.style.position = "fixed"
  area.style.top = "0"
  area.style.left = "0"
  area.style.width = "1px"
  area.style.height = "1px"
  area.style.opacity = "0"
  area.style.pointerEvents = "none"
  const active = document.activeElement as HTMLElement | null
  document.body.appendChild(area)
  area.focus({ preventScroll: true })
  area.select()
  area.setSelectionRange(0, text.length)
  let copied = false
  try {
    copied = document.execCommand("copy")
  } catch {
    copied = false
  }
  area.remove()
  active?.focus({ preventScroll: true })
  return copied
}

export const browserClipboard: ClipboardPort = {
  async copyText(text) {
    if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text)
        return true
      } catch {
        return legacyCopy(text)
      }
    }
    return legacyCopy(text)
  },
}

export function selectElementContents(element: HTMLElement | null) {
  if (!element || typeof document === "undefined" || typeof window === "undefined") return
  const range = document.createRange()
  range.selectNodeContents(element)
  const selection = window.getSelection()
  selection?.removeAllRanges()
  selection?.addRange(range)
}

export function detectCopyShortcut(): string {
  if (typeof navigator === "undefined") return "Ctrl+C"
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } }
  const hint = nav.userAgentData?.platform ?? navigator.userAgent
  return /Mac|iPhone|iPad/i.test(hint) ? "⌘C" : "Ctrl+C"
}
