import { cn } from "@/presentation/lib/utils"

type AvatarProps = {
  initials: string
  size?: "sm" | "default"
  className?: string
}

function Avatar({ initials, size = "default", className }: AvatarProps) {
  return (
    <span
      data-slot="avatar"
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl border border-border bg-secondary font-semibold text-foreground select-none",
        size === "sm" ? "size-8 text-[13px]" : "size-9 text-[13px]",
        className,
      )}
    >
      {initials}
    </span>
  )
}

export { Avatar }
