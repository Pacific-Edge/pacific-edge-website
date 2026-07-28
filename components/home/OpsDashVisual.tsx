"use client"

import { motion } from "framer-motion"

import { EASE_OUT, tProduct } from "@/lib/motion"
import { ProductFrame } from "@/components/ui/product/ProductFrame"
import { DataRow } from "@/components/ui/product/DataRow"
import { StatusChip } from "@/components/ui/product/StatusChip"
import { LiveDot } from "@/components/ui/product/LiveDot"

type Props = { reduce: boolean | null }

const JOBS = [
  { label: "New booking · Cedar Dental", tag: "Booked" as const },
  { label: "Cancellation refilled", tag: "Booked" as const },
  { label: "Callback · Mega Rebar", tag: "Pending" as const },
]

const CHIP_VARIANT = {
  Booked: "confirmed",
  Pending: "pending",
} as const

/**
 * Live-operations dashboard mock for the "Custom Software Builds" card — a
 * job-routing board on the product design language (design/PRODUCT-DESIGN-SYSTEM.md):
 * flat ProductFrame, Segoe UI chrome text, strokes not glow. Entrance still
 * follows the marketing page's scroll-reveal timing; internal micro-motion
 * (row stagger, check-draw, capacity fill) uses the faster product cadence.
 */
export default function OpsDashVisual({ reduce }: Props) {
  return (
    <div className="relative flex h-full w-full items-stretch justify-center" aria-hidden>
      <motion.div
        className="w-full max-w-[26rem]"
        initial={reduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
      >
        <ProductFrame>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="font-[var(--product-font)] text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-text3)]">
                Live operations
              </p>
              <p className="mt-1 font-[var(--product-font)] text-sm font-semibold text-[var(--color-text)] sm:text-base">
                Ops dashboard
              </p>
            </div>
            <motion.span
              className="flex items-center gap-1.5 rounded-[var(--product-radius)] border border-[var(--color-border)] bg-[var(--color-bg2)] px-2.5 py-1 font-[var(--product-font)] text-[10px] font-semibold text-[var(--color-text2)]"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={tProduct(0.85)}
            >
              <LiveDot reduce={reduce} className="!bg-[var(--color-accent-ink)]" />
              Real-time
            </motion.span>
          </div>

          <div className="space-y-1">
            {JOBS.map((job, i) => (
              <motion.div
                key={job.label}
                initial={reduce ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={tProduct(0.3 + i * 0.1)}
              >
                <DataRow
                  icon={
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  }
                  label={job.label}
                  trailing={<StatusChip variant={CHIP_VARIANT[job.tag]}>{job.tag}</StatusChip>}
                />
              </motion.div>
            ))}
          </div>

          {/* Capacity bar */}
          <div className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-3">
            <div className="flex items-center justify-between">
              <span className="font-[var(--product-font)] text-[11px] text-[var(--color-text2)]">Capacity</span>
              <span className="font-[var(--product-font)] text-sm font-semibold text-[var(--color-text)]">86%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-[var(--product-radius)] bg-[var(--color-bg2)]">
              <motion.div
                className="h-full rounded-[var(--product-radius)] bg-[var(--color-accent)]"
                initial={reduce ? false : { width: "0%" }}
                whileInView={{ width: "86%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, duration: 1.1, ease: EASE_OUT }}
              />
            </div>
          </div>
        </ProductFrame>
      </motion.div>
    </div>
  )
}
