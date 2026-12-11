import { useState, type ReactNode } from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/presentation/components/ui/alert-dialog"
import { Button } from "@/presentation/components/ui/button"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"

type ConfirmActionProps = {
  label: ReactNode
  ariaLabel?: string
  title: string
  description: string
  confirmLabel: string
  destructive?: boolean
  disabled?: boolean
  size?: "default" | "sm" | "icon" | "icon-sm"
  onConfirm: () => Promise<void> | void
}

export function ConfirmAction({
  label,
  ariaLabel,
  title,
  description,
  confirmLabel,
  destructive,
  disabled,
  size = "default",
  onConfirm,
}: ConfirmActionProps) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  const confirm = async () => {
    setBusy(true)
    try {
      await onConfirm()
      setOpen(false)
    } finally {
      setBusy(false)
    }
  }

  const trigger = (
    <AlertDialogTrigger
      disabled={disabled}
      render={
        <Button
          variant={destructive ? "destructive" : "outline"}
          size={size}
          aria-label={ariaLabel}
        />
      }
    >
      {label}
    </AlertDialogTrigger>
  )

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {ariaLabel ? <ActionTooltip content={ariaLabel}>{trigger}</ActionTooltip> : trigger}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={busy}>취소</AlertDialogCancel>
          <AlertDialogAction
            variant={destructive ? "destructive" : "default"}
            disabled={busy}
            onClick={() => void confirm()}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
