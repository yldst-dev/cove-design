import { SearchIcon, type LucideIcon } from "lucide-react"
import { useMemo, useState } from "react"

import { filterCommandGroups, type CommandItemData } from "@/domain/ui-kit"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/presentation/components/ui/dialog"
import { Input } from "@/presentation/components/ui/input"
import { Kbd, KbdGroup } from "@/presentation/components/ui/kbd"
import { cn } from "@/presentation/lib/utils"

export type CommandActionItem = CommandItemData & {
  icon?: LucideIcon
  onSelect: () => void
}

export type CommandActionGroup = {
  heading: string
  items: readonly CommandActionItem[]
}

export function CommandPalette({
  groups,
  placeholder = "명령이나 화면 검색",
  emptyText = "일치하는 명령이 없습니다.",
  ariaLabel = "명령 검색",
  className,
}: {
  groups: readonly CommandActionGroup[]
  placeholder?: string
  emptyText?: string
  ariaLabel?: string
  className?: string
}) {
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)

  const filteredGroups = useMemo(() => filterCommandGroups(groups, query), [groups, query])
  const flatItems = useMemo(
    () => filteredGroups.flatMap((group) => group.items),
    [filteredGroups],
  )

  const clampedIndex = flatItems.length === 0 ? -1 : Math.min(activeIndex, flatItems.length - 1)

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (flatItems.length === 0) return
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((prev) => (prev + 1) % flatItems.length)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length)
    } else if (event.key === "Enter" && clampedIndex >= 0) {
      event.preventDefault()
      flatItems[clampedIndex]?.onSelect()
      setQuery("")
      setActiveIndex(0)
    }
  }

  let runningIndex = -1

  return (
    <div
      data-slot="command"
      className={cn(
        "flex flex-col gap-3 rounded-2xl border border-border bg-card p-3.5 text-card-foreground",
        className,
      )}
    >
      <div className="relative">
        <SearchIcon
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label={ariaLabel}
          className="pl-10"
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActiveIndex(0)
          }}
          onKeyDown={handleKeyDown}
        />
      </div>

      <div
        role="listbox"
        aria-label={ariaLabel}
        className="flex max-h-72 flex-col gap-3 overflow-y-auto pr-0.5"
      >
        {filteredGroups.map((group) => (
          <div key={group.heading} className="flex flex-col gap-1">
            <span className="px-2.5 text-[13px] font-medium text-muted-foreground">
              {group.heading}
            </span>
            {group.items.map((item) => {
              runningIndex += 1
              const itemIndex = runningIndex
              const active = itemIndex === clampedIndex
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIndex(itemIndex)}
                  onClick={() => {
                    item.onSelect()
                    setQuery("")
                    setActiveIndex(0)
                  }}
                  className={cn(
                    "flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    active ? "bg-secondary text-foreground" : "text-foreground hover:bg-secondary/60",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {Icon && <Icon className="size-4 shrink-0 text-muted-foreground" />}
                    <span className="truncate">{item.label}</span>
                    {item.hint && (
                      <span className="hidden truncate text-[13px] font-normal text-muted-foreground sm:inline">
                        {item.hint}
                      </span>
                    )}
                  </span>
                  {item.shortcut && item.shortcut.length > 0 && (
                    <KbdGroup className="shrink-0">
                      {item.shortcut.map((key) => (
                        <Kbd key={key}>{key}</Kbd>
                      ))}
                    </KbdGroup>
                  )}
                </button>
              )
            })}
          </div>
        ))}

        {flatItems.length === 0 && (
          <p className="py-6 text-center text-[15px] text-muted-foreground">{emptyText}</p>
        )}
      </div>
    </div>
  )
}

export function CommandDialog({
  open,
  onOpenChange,
  title = "빠른 이동",
  description = "화살표 키와 Enter로 화면과 테마를 바로 전환합니다.",
  groups,
  placeholder,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  groups: readonly CommandActionGroup[]
  placeholder?: string
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-4">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <CommandPalette
          groups={groups}
          placeholder={placeholder}
          className="border-0 bg-transparent p-0"
        />
      </DialogContent>
    </Dialog>
  )
}
