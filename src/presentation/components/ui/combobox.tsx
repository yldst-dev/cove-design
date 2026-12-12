import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { CheckIcon, ChevronDownIcon, SearchIcon } from "lucide-react"

import { cn } from "@/presentation/lib/utils"

export type ComboboxOption = {
  value: string
  label: string
  hint?: string
}

type SearchableComboboxProps = {
  options: readonly ComboboxOption[]
  value: ComboboxOption | null
  onChange: (value: ComboboxOption | null) => void
  placeholder?: string
  emptyText?: string
  ariaLabel?: string
  className?: string
}

export function SearchableCombobox({
  options,
  value,
  onChange,
  placeholder = "검색하여 선택",
  emptyText = "일치하는 항목이 없습니다.",
  ariaLabel = "항목 검색",
  className,
}: SearchableComboboxProps) {
  return (
    <ComboboxPrimitive.Root
      items={options}
      value={value}
      onValueChange={(next) => onChange(next ?? null)}
      itemToStringLabel={(item) => item.label}
      itemToStringValue={(item) => item.value}
      isItemEqualToValue={(a, b) => a.value === b.value}
    >
      <div data-slot="combobox" className={cn("relative w-full", className)}>
        <SearchIcon
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <ComboboxPrimitive.Input
          aria-label={ariaLabel}
          placeholder={placeholder}
          className="h-11 w-full rounded-xl border border-input bg-card pr-10 pl-10 text-sm text-foreground transition-colors duration-200 outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-background/60"
        />
        <ComboboxPrimitive.Trigger
          aria-label="목록 열기"
          className="group/cb-trigger absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-control text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-foreground outline-none"
        >
          <ChevronDownIcon className="size-4 transition-transform duration-200 group-data-popup-open/cb-trigger:rotate-180" />
        </ComboboxPrimitive.Trigger>
      </div>

      <ComboboxPrimitive.Portal>
        <ComboboxPrimitive.Positioner sideOffset={6} className="z-50">
          <ComboboxPrimitive.Popup
            data-slot="combobox-content"
            className="z-50 min-w-(--anchor-width) scale-100 rounded-2xl border border-border bg-popover p-1.5 text-popover-foreground outline-none origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0"
          >
            <ComboboxPrimitive.Empty>
              <span className="block px-3 py-5 text-center text-sm text-muted-foreground">
                {emptyText}
              </span>
            </ComboboxPrimitive.Empty>
            <ComboboxPrimitive.List className="flex max-h-60 flex-col gap-0.5 overflow-y-auto outline-none">
              {(item: ComboboxOption) => (
                <ComboboxPrimitive.Item
                  key={item.value}
                  value={item}
                  className="flex min-h-10 cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm text-foreground outline-none select-none transition-colors duration-150 data-highlighted:bg-secondary data-selected:font-medium"
                >
                  <span className="flex min-w-0 items-baseline gap-2">
                    <span className="truncate">{item.label}</span>
                    {item.hint && (
                      <span className="text-[13px] text-muted-foreground">{item.hint}</span>
                    )}
                  </span>
                  <ComboboxPrimitive.ItemIndicator className="shrink-0 text-foreground">
                    <CheckIcon className="size-4" />
                  </ComboboxPrimitive.ItemIndicator>
                </ComboboxPrimitive.Item>
              )}
            </ComboboxPrimitive.List>
          </ComboboxPrimitive.Popup>
        </ComboboxPrimitive.Positioner>
      </ComboboxPrimitive.Portal>
    </ComboboxPrimitive.Root>
  )
}
