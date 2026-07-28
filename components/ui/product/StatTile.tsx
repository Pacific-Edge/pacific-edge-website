import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type StatTileProps = {
  label: string
  value: ReactNode
  gold?: boolean
  className?: string
}

/**
 * Big number + caption label (design/PRODUCT-DESIGN-SYSTEM.md §3). `gold` is
 * reserved for revenue/recovery metrics only — everything else stays neutral
 * so gold keeps meaning "money," not "here's a number."
 */
export function StatTile({ label, value, gold = false, className }: StatTileProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="font-[var(--product-font)] text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--color-text3)]">
        {label}
      </span>
      <span
        className={cn(
          "font-[var(--product-font)] text-2xl font-semibold",
          gold ? "text-[var(--product-gold-ink)]" : "text-[var(--color-text)]"
        )}
      >
        {value}
      </span>
    </div>
  )
}
