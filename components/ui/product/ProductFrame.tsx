import type { ElementType, ReactNode } from "react"

import { cn } from "@/lib/utils"

type ProductFrameProps = {
  as?: ElementType
  children: ReactNode
  className?: string
}

/**
 * Flat mock-card wrapper for anything representing the actual product
 * (design/PRODUCT-DESIGN-SYSTEM.md §3). Rigid Windows-enterprise flat: a stroke
 * defines the edge, no shadow, no float, sharp 0px corners — dropped
 * --shadow-mock entirely (2026-07-28) after a live look read as too soft.
 */
export function ProductFrame({ as: Tag = "div", children, className }: ProductFrameProps) {
  return (
    <Tag
      className={cn(
        "pe-product relative rounded-[var(--product-radius)] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 sm:p-5",
        className
      )}
    >
      {children}
    </Tag>
  )
}
