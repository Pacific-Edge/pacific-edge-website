import { cn } from "@/lib/utils"

type StatusChipVariant = "confirmed" | "pending" | "revenue" | "priority"

const VARIANT_CLASS: Record<StatusChipVariant, string> = {
  confirmed: "bg-[color-mix(in_oklab,var(--color-accent)_16%,transparent)] text-[var(--color-accent-ink)]",
  pending: "bg-[var(--color-bg2)] text-[var(--color-text2)]",
  revenue: "bg-[var(--product-gold-tint)] text-[var(--product-gold-ink)]",
  priority: "bg-[var(--product-gold-tint)] text-[var(--product-gold-ink)]",
}

type StatusChipProps = {
  variant: StatusChipVariant
  children: string
  className?: string
}

/**
 * Status belongs in a chip, not colored text (design/PRODUCT-DESIGN-SYSTEM.md §5).
 * `revenue`/`priority` are the only gold-bearing variant — dark gold-ink text
 * on a gold tint, never a gold fill with white text.
 */
export function StatusChip({ variant, children, className }: StatusChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--product-radius)] px-2 py-0.5 font-[var(--product-font)] text-[10px] font-semibold",
        VARIANT_CLASS[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
