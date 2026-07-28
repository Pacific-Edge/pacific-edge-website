import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type DataRowProps = {
  icon: ReactNode
  label: string
  trailing?: ReactNode
  className?: string
}

/**
 * Dense icon + label + trailing-chip row for feed/job-list content
 * (design/PRODUCT-DESIGN-SYSTEM.md §3/§5). Hover is a subtle gray fill, not a
 * recolor — selection state (mint tint + left indicator) is left to the
 * consumer since not every list needs it.
 */
export function DataRow({ icon, label, trailing, className }: DataRowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-[var(--product-radius)] px-2.5 py-2 transition-colors hover:bg-[var(--color-bg2)]",
        className
      )}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--product-radius)] bg-[var(--color-accent)] text-[var(--color-on-accent)]">
        {icon}
      </span>
      <span className="min-w-0 flex-1 truncate font-[var(--product-font)] text-[12px] font-medium text-[var(--color-text)]">
        {label}
      </span>
      {trailing}
    </div>
  )
}
