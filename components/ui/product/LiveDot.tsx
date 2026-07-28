"use client"

import { motion } from "framer-motion"

type LiveDotProps = {
  reduce: boolean | null
  className?: string
}

/**
 * Flat pulsing indicator — opacity pulse only, no glow ring (unlike the
 * current mockups' box-shadow bloom). design/PRODUCT-DESIGN-SYSTEM.md §3/§4: strokes
 * and flat fills, not glow.
 */
export function LiveDot({ reduce, className = "" }: LiveDotProps) {
  if (reduce) {
    return <span className={`h-1.5 w-1.5 rounded-full bg-[var(--color-on-accent)] ${className}`} />
  }

  return (
    <motion.span
      className={`h-1.5 w-1.5 rounded-full bg-[var(--color-on-accent)] ${className}`}
      animate={{ opacity: [1, 0.3, 1] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    />
  )
}
