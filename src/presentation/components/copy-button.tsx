import { CheckIcon, CopyIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState, type RefObject } from "react"
import { toast } from "sonner"

import { detectCopyShortcut, selectElementContents } from "@/infrastructure/browser-clipboard"
import { appServices } from "@/infrastructure/container"
import { Button } from "@/presentation/components/ui/button"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"

type CopyButtonProps = {
  value: string
  label?: string
  iconOnly?: boolean
  selectTarget?: RefObject<HTMLElement | null>
}

export function CopyButton({
  value,
  label = "복사",
  iconOnly = false,
  selectTarget,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(id)
  }, [copied])

  const copy = async () => {
    if (await appServices.clipboard.copyText(value)) {
      setCopied(true)
      return
    }
    selectElementContents(selectTarget?.current ?? null)
    toast.error(
      `자동 복사가 막혀 있어 값을 선택해 두었습니다. ${detectCopyShortcut()}로 복사해 주세요.`,
    )
  }

  const button = (
    <Button
      type="button"
      variant="outline"
      size={iconOnly ? "icon-sm" : "sm"}
      onClick={() => void copy()}
      aria-label={copied ? "복사됨" : label}
    >
      <span className="relative size-4" aria-hidden>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={copied ? "done" : "copy"}
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotate: 20 }}
            transition={{ type: "spring", stiffness: 520, damping: 28 }}
          >
            {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </span>
      {!iconOnly && <span aria-live="polite">{copied ? "복사됨" : label}</span>}
    </Button>
  )

  if (!iconOnly) return button
  return <ActionTooltip content={copied ? "복사됨" : label}>{button}</ActionTooltip>
}
