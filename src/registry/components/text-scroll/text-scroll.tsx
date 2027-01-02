"use client"

import {
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
} from "react"

import { cn } from "@/lib/utils"

// Without scroll timelines, shadcn fades both edges even at the endpoints.
const needsFadeFallback =
  typeof CSS !== "undefined" && !CSS.supports("animation-timeline: scroll()")

function updateFade(viewport: HTMLDivElement, distance: number) {
  const left = Math.abs(viewport.scrollLeft)
  viewport.style.setProperty(
    "--scroll-fade-s",
    `min(var(--scroll-fade-size), ${left}px)`
  )
  viewport.style.setProperty(
    "--scroll-fade-e",
    `min(var(--scroll-fade-size), ${Math.max(0, distance - left)}px)`
  )
}

export type TextScrollProps = Omit<
  ComponentProps<"div">,
  "children" | "dangerouslySetInnerHTML"
> & {
  /** Text to display on a single line. */
  children: string
  /** Classes applied to the scrollable container. */
  className?: string
  /**
   * Wait time in milliseconds after the pointer enters.
   * @defaultValue 300
   */
  delay?: number
  /**
   * Scroll speed in pixels per second. Set to 0 to disable scrolling.
   * @defaultValue 40
   */
  speed?: number
}

export function TextScroll({
  ref: forwardedRef,
  children,
  className,
  delay = 300,
  speed = 40,
  ...props
}: TextScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const maxScroll = useRef(0)
  const [overflow, setOverflow] = useState(false)
  const autoScroll = speed > 0
  const getDelay = useEffectEvent(() => delay)
  const getSpeed = useEffectEvent(() => speed)

  useImperativeHandle(forwardedRef, () => ref.current!, [])

  useEffect(() => {
    const viewport = ref.current
    const content = viewport?.firstElementChild
    if (!viewport || !content) return

    const observer = new ResizeObserver(() => {
      const distance = viewport.scrollWidth - viewport.clientWidth
      if (distance === maxScroll.current) return

      // Resizing changes the destination, not the user's intent to scroll.
      const wasOverflowing = maxScroll.current > 0
      const hasOverflow = distance > 0
      maxScroll.current = distance
      if (wasOverflowing !== hasOverflow) setOverflow(hasOverflow)
      if (needsFadeFallback && hasOverflow) updateFade(viewport, distance)
    })
    observer.observe(viewport)
    observer.observe(content)
    return () => observer.disconnect()
  }, [children])

  useEffect(() => {
    const viewport = ref.current
    if (!viewport || !overflow || !autoScroll) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const controller = new AbortController()
    const { signal } = controller
    let timer = 0
    let frame = 0

    function stop() {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
    }

    const reset = () => {
      stop()
      viewport.scrollLeft = 0
      if (needsFadeFallback) updateFade(viewport, maxScroll.current)
    }

    const scrollToEnd = () => {
      let left = Math.abs(viewport.scrollLeft)
      if (left >= maxScroll.current) return

      const direction = getComputedStyle(viewport).direction === "rtl" ? -1 : 1
      let previous = performance.now()
      const tick = (now: number) => {
        // Keep fractional pixels across frames, even when scrollLeft rounds.
        const elapsed = Math.max(0, now - previous) / 1000
        previous = now
        left = Math.min(left + getSpeed() * elapsed, maxScroll.current)
        viewport.scrollLeft = direction * left
        if (left < maxScroll.current) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    function start() {
      stop()
      if (motion.matches) return
      timer = window.setTimeout(scrollToEnd, getDelay())
    }

    viewport.addEventListener(
      "pointerenter",
      (event) => {
        if (event.pointerType !== "mouse" || event.buttons) return
        start()
      },
      { signal }
    )
    viewport.addEventListener(
      "pointerleave",
      (event) => {
        if (event.pointerType !== "mouse" || event.buttons) return
        reset()
      },
      { signal }
    )

    // Keep the text still while the user selects it.
    viewport.addEventListener("pointerdown", stop, { signal })
    if (needsFadeFallback) {
      viewport.addEventListener(
        "scroll",
        () => updateFade(viewport, maxScroll.current),
        { signal }
      )
    }
    motion.addEventListener("change", reset, { signal })
    if (
      viewport.matches(":hover") &&
      window.matchMedia("(any-hover: hover)").matches
    ) {
      start()
    }

    return () => {
      reset()
      controller.abort()
    }
  }, [overflow, autoScroll, children])

  return (
    <div
      ref={ref}
      data-slot="text-scroll"
      className={cn(
        "min-w-0 overflow-x-hidden scroll-auto whitespace-nowrap",
        overflow && "scroll-fade-x [--scroll-fade-reveal:16px] scroll-fade-4",
        className
      )}
      {...props}
    >
      <span className="block w-max">{children}</span>
    </div>
  )
}
