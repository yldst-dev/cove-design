import { Code2Icon, EyeIcon, type LucideIcon } from "lucide-react"
import { LayoutGroup, motion } from "motion/react"
import { useId, useState, type ReactNode } from "react"

import { CopyButton } from "@/presentation/components/copy-button"
import { pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

export function CodePreview({
  icon: Icon,
  title,
  description,
  code,
  children,
  className,
}: {
  icon?: LucideIcon
  title: string
  description: string
  code: string
  children: ReactNode
  className?: string
}) {
  const [mode, setMode] = useState<"preview" | "code">("preview")
  const groupId = useId()

  return (
    <section
      data-slot="code-preview"
      className={cn("flex min-w-0 flex-col gap-4 rounded-2xl bg-secondary/45 p-5", className)}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
            {Icon && <Icon className="size-4 shrink-0 text-muted-foreground" />}
            <span>{title}</span>
          </h3>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{description}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <LayoutGroup id={`code-preview-${groupId}`}>
            <div
              role="group"
              aria-label={`${title} 보기 전환`}
              className="inline-flex items-center gap-1 rounded-track border border-border bg-secondary p-1"
            >
              {(
                [
                  { id: "preview", label: "미리보기", icon: EyeIcon },
                  { id: "code", label: "코드", icon: Code2Icon },
                ] as const
              ).map((option) => {
                const active = mode === option.id
                const TabIcon = option.icon
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setMode(option.id)}
                    aria-pressed={active}
                    className={cn(
                      "relative inline-flex min-h-9 items-center gap-1.5 rounded-control px-3 text-[13px] font-medium transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId={`code-preview-pill-${groupId}`}
                        transition={pillSpring}
                        className="absolute inset-0 rounded-control border border-border bg-card"
                      />
                    )}
                    <TabIcon className="relative z-10 size-3.5" />
                    <span className="relative z-10">{option.label}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        </div>
      </div>

      {mode === "preview" ? (
        <div className="min-w-0">{children}</div>
      ) : (
        <div className="relative rounded-xl border border-border bg-card p-4">
          <div className="absolute top-3 right-3">
            <CopyButton value={code} label={`${title} 코드 복사`} iconOnly />
          </div>
          <pre className="overflow-x-auto pr-12 text-sm leading-relaxed text-foreground">
            <code>{code}</code>
          </pre>
        </div>
      )}
    </section>
  )
}
