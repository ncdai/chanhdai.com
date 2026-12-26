"use client"

import {
  Children,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react"
import type { ReactNode } from "react"
import { AnimatePresence, motion, useInView, usePageInView } from "motion/react"

import { cn } from "@/lib/utils"

const CYCLE_INTERVAL = 5000
const STAGGER = 0.07
const FADE = { duration: 0.5, ease: "easeInOut" } as const
const WIDE_SLOTS = 5
const COMPACT_SLOTS = 6
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY)
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}

export type LogosWaveProps = Omit<React.ComponentProps<"div">, "ref"> & {
  /** Each child represents one logo in the rotation. */
  children: ReactNode
  /**
   * Number of logos shown at once, capped at the number of children.
   * By default, wide containers show five logos and smaller ones show six.
   * Set a count for a single row and use `--column-count` to wrap it.
   */
  columnCount?: number
}

export function LogosWave({
  children,
  columnCount,
  className,
  ...props
}: LogosWaveProps) {
  const logos = Children.toArray(children)
  const responsive = columnCount === undefined
  const slotCount = Math.min(
    logos.length,
    responsive ? COMPACT_SLOTS : Math.max(1, Math.floor(columnCount) || 1)
  )
  const columns = responsive ? "var(--wave-columns)" : slotCount

  const gridRef = useRef<HTMLDivElement>(null)
  const inView = useInView(gridRef)
  const pageVisible = usePageInView()
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false
  )
  const [offset, setOffset] = useState(0)
  const shouldCycle =
    inView &&
    pageVisible &&
    !reduceMotion &&
    logos.length > (responsive ? WIDE_SLOTS : slotCount)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid || !shouldCycle) return

    const timer = window.setInterval(() => {
      // Only the responsive layout hides the last slot in wide containers.
      const visibleCount = responsive
        ? Array.from(grid.children).filter((slot) => slot.clientWidth > 0)
            .length
        : slotCount
      setOffset((current) => (current + visibleCount) % logos.length)
    }, CYCLE_INTERVAL)

    return () => window.clearInterval(timer)
  }, [shouldCycle, logos.length, responsive, slotCount])

  if (!logos.length) return null

  return (
    <div
      data-slot="logos-wave"
      className={cn("@container w-full min-w-0", className)}
      {...props}
    >
      <div
        ref={gridRef}
        className={cn(
          "grid items-center gap-y-3 overflow-clip",
          responsive &&
            "[--wave-columns:2] @md:[--wave-columns:3] @4xl:[--wave-columns:5]",
          reduceMotion && "justify-items-center"
        )}
        style={{
          gridTemplateColumns: `repeat(min(${slotCount}, var(--column-count, ${columns})), minmax(0, 1fr))`,
        }}
      >
        {reduceMotion
          ? logos
          : Array.from({ length: slotCount }, (_, slot) => {
              const index = (offset + slot) % logos.length
              const delay = slot * STAGGER
              return (
                <div
                  key={slot}
                  className={cn(
                    "grid grid-cols-1 items-center",
                    responsive && slot >= WIDE_SLOTS && "@4xl:hidden"
                  )}
                >
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={index}
                      className="col-start-1 row-start-1 flex items-center justify-center"
                      initial={{
                        transform: "translateX(-32px) scale(1)",
                        opacity: 0,
                        filter: "blur(6px)",
                      }}
                      animate={{
                        transform: "translateX(0px) scale(1)",
                        opacity: 1,
                        filter: "blur(0px)",
                      }}
                      exit={{
                        transform: "translateX(32px) scale(0.5)",
                        opacity: 0,
                        filter: "blur(6px)",
                      }}
                      transition={{
                        type: "spring",
                        duration: 0.8,
                        bounce: 0.18,
                        delay,
                        opacity: { ...FADE, delay },
                        filter: { ...FADE, delay },
                      }}
                    >
                      {logos[index]}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )
            })}
      </div>
    </div>
  )
}
