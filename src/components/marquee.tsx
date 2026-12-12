"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { useMergedRefs } from "@base-ui/utils/useMergedRefs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { useDirection } from "@/components/ui/direction"

const ROOT_NAME = "Marquee"
const CONTENT_NAME = "MarqueeContent"

const FOCUSABLE_SELECTOR =
  'a[href], area[href], button, input, select, textarea, iframe, summary, [tabindex], [contenteditable]:not([contenteditable="false"])'

type Side = "left" | "right" | "top" | "bottom"
type Orientation = "horizontal" | "vertical"
type Direction = "ltr" | "rtl"

type RootElement = HTMLDivElement
type ContentElement = HTMLDivElement

function useMarqueeLayout(
  rootRef: React.RefObject<RootElement | null>,
  content: ContentElement | null,
  orientation: Orientation,
  autoFill: boolean,
  gap: string | number
) {
  const [layout, setLayout] = React.useState({ copies: 1, distance: 0 })

  React.useLayoutEffect(() => {
    const root = rootRef.current
    const track = content?.parentElement
    if (!root || !content || !track) return

    const vertical = orientation === "vertical"
    const axis = vertical ? "height" : "width"

    const measure = () => {
      const viewport = root.getBoundingClientRect()[axis]
      const size = content.getBoundingClientRect()[axis]
      if (viewport <= 0 || size <= 0) return

      // The trailing margin resolves CSS lengths (rem, calc, etc.) to pixels.
      const style = getComputedStyle(track)
      const spacing =
        parseFloat(vertical ? style.marginBottom : style.marginInlineEnd) || 0
      const stride = size + spacing
      if (stride <= 0) return

      const copies = autoFill
        ? Math.max(1, Math.ceil((viewport + spacing) / stride))
        : 1
      const distance = Math.max(viewport + spacing, copies * stride)
      setLayout((prev) =>
        prev.copies === copies && prev.distance === distance
          ? prev
          : { copies, distance }
      )
    }

    measure()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    observer.observe(content)
    return () => observer.disconnect()
  }, [rootRef, content, orientation, autoFill, gap])

  return layout
}

interface MarqueeContextValue {
  side: Side
  orientation: Orientation
  dir: Direction
  setContent: React.RefCallback<ContentElement>
  rootRef: React.RefObject<RootElement | null>
  copies: number
  pauseOnHover: boolean
  reverse: boolean
}

const MarqueeContext = React.createContext<MarqueeContextValue | null>(null)

function useMarqueeContext(consumerName: string) {
  const context = React.useContext(MarqueeContext)
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${ROOT_NAME}\``)
  }
  return context
}

interface MarqueeProps
  extends React.ComponentProps<"div">, useRender.ComponentProps<"div"> {
  side?: Side
  dir?: Direction
  speed?: number
  delay?: number
  loopCount?: number
  gap?: string | number
  autoFill?: boolean
  pauseOnHover?: boolean
  pauseOnKeyboard?: boolean
  reverse?: boolean
}

function Marquee(props: MarqueeProps) {
  const {
    side = "left",
    dir: dirProp,
    speed = 50,
    delay = 0,
    loopCount = 0,
    gap = "1rem",
    render,
    autoFill = false,
    pauseOnHover = false,
    pauseOnKeyboard = false,
    reverse = false,
    className,
    style: styleProp,
    ref,
    ...marqueeProps
  } = props

  const orientation: Orientation =
    side === "top" || side === "bottom" ? "vertical" : "horizontal"

  const contextDir = useDirection()
  const dir = dirProp ?? contextDir

  const rootRef = React.useRef<RootElement>(null)
  const [content, setContent] = React.useState<ContentElement | null>(null)
  const composedRef = useMergedRefs(ref, rootRef)

  const { copies, distance } = useMarqueeLayout(
    rootRef,
    content,
    orientation,
    autoFill,
    gap
  )
  const duration = distance / Math.max(0.001, speed)

  const [paused, setPaused] = React.useState(false)

  const onKeyDown = React.useCallback(
    (event: React.KeyboardEvent) => {
      if (
        pauseOnKeyboard &&
        event.target === event.currentTarget &&
        event.key === " " &&
        !event.defaultPrevented
      ) {
        event.preventDefault()
        if (!event.repeat) setPaused((prev) => !prev)
      }
    },
    [pauseOnKeyboard]
  )

  // Native focus scrolling cannot reach items translated past the start edge
  // and leaves the loop offset, so seek the animation to reveal the item
  const onFocus = React.useCallback(
    (event: React.FocusEvent<RootElement>) => {
      // The root itself is focusable with pauseOnKeyboard and needs no seek
      if (
        event.target === event.currentTarget ||
        !event.target.matches(":focus-visible")
      )
        return

      const root = event.currentTarget
      const target =
        event.target.closest('[data-slot="marquee-item"]') ?? event.target
      // The browser has already scrolled the root by the time this runs
      root.scrollTo(0, 0)

      const isVertical = orientation === "vertical"
      const rootRect = root.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      // Honors scroll-padding the way native focus scrolling would
      const rootStyle = getComputedStyle(root)
      const viewStart =
        (isVertical ? rootRect.top : rootRect.left) +
        (parseFloat(
          isVertical ? rootStyle.scrollPaddingTop : rootStyle.scrollPaddingLeft
        ) || 0)
      const viewEnd =
        (isVertical ? rootRect.bottom : rootRect.right) -
        (parseFloat(
          isVertical
            ? rootStyle.scrollPaddingBottom
            : rootStyle.scrollPaddingRight
        ) || 0)
      const itemStart = isVertical ? targetRect.top : targetRect.left
      const itemEnd = isVertical ? targetRect.bottom : targetRect.right

      let shift = 0
      if (itemStart < viewStart) shift = viewStart - itemStart
      else if (itemEnd > viewEnd) shift = viewEnd - itemEnd
      if (shift === 0) return

      // Sign of the track's movement along the axis as animation time advances
      const movesNegative = isVertical
        ? side === "top"
        : (side === "left") === (dir === "ltr")
      const travel = (movesNegative ? -1 : 1) * (reverse ? -1 : 1)

      const tracks = root.querySelectorAll<HTMLElement>(
        ':scope > :is([data-slot="marquee-content"], [data-slot="marquee-clone"])'
      )

      for (const track of tracks) {
        // Only the loop is seeked, not other animations or transitions on the track
        const animation = track
          .getAnimations()
          .find(
            (item) =>
              item instanceof CSSAnimation &&
              item.animationName.startsWith("marquee-")
          )
        if (!animation?.effect) continue

        const { delay = 0, duration } = animation.effect.getComputedTiming()
        const cycle = Number(duration)
        if (cycle <= 0 || distance <= 0) continue

        const local = Math.max(0, Number(animation.currentTime) - delay)
        const iteration = Math.floor(local / cycle) * cycle
        const progress = local - iteration
        // Wrapping would jump the item by a full loop, so items near the start
        // of the track stop at the closest position they can reach
        const next = Math.min(
          Math.max(progress + (travel * shift * cycle) / distance, 0),
          Math.max(0, cycle - 1)
        )
        animation.currentTime = delay + iteration + next
      }
    },
    [orientation, side, dir, reverse, distance]
  )

  const style = React.useMemo<React.CSSProperties>(
    () => ({
      "--marquee-duration": `${duration}s`,
      "--marquee-gap": typeof gap === "number" ? `${gap}px` : gap,
      "--marquee-delay": `${delay}s`,
      "--marquee-loop-count":
        loopCount === 0 || loopCount === Infinity
          ? "infinite"
          : loopCount.toString(),
      ...styleProp,
    }),
    [duration, gap, delay, loopCount, styleProp]
  )

  const contextValue = React.useMemo<MarqueeContextValue>(
    () => ({
      side,
      orientation,
      dir,
      setContent,
      rootRef,
      copies,
      pauseOnHover,
      reverse,
    }),
    [side, orientation, dir, copies, pauseOnHover, reverse]
  )

  const element = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        role: "marquee" as React.AriaRole,
        "aria-live": "off",
        dir,
        tabIndex: pauseOnKeyboard ? 0 : undefined,
        ref: composedRef,
        className: cn(
          "relative flex overflow-hidden",
          orientation === "vertical" && "h-full flex-col",
          orientation === "horizontal" && "w-full",
          paused && "**:paused",
          "group/marquee",
          pauseOnKeyboard &&
            "rounded-md focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
          className
        ),
        style,
        onKeyDown: pauseOnKeyboard ? onKeyDown : undefined,
        onFocus,
      },
      marqueeProps
    ),
    render,
    state: {
      slot: "marquee",
      orientation,
    },
  })

  return (
    <MarqueeContext.Provider value={contextValue}>
      <div data-slot="marquee-wrapper" className="grid">
        {element}
      </div>
    </MarqueeContext.Provider>
  )
}

const marqueeContentVariants = cva(
  // Paused rather than removed so focus can still seek hidden items into view
  "flex min-w-full shrink-0 gap-(--marquee-gap) group-has-focus-visible/marquee:paused motion-reduce:paused",
  {
    variants: {
      side: {
        left: "animate-marquee-left",
        right: "animate-marquee-right",
        top: "min-h-full min-w-auto animate-marquee-up flex-col",
        bottom: "min-h-full min-w-auto animate-marquee-down flex-col",
      },
      dir: {
        ltr: "",
        rtl: "",
      },
      pauseOnHover: {
        true: "group-hover/marquee:paused",
        false: "",
      },
    },
    compoundVariants: [
      {
        side: "left",
        dir: "rtl",
        className: "animate-marquee-left-rtl",
      },
      {
        side: "right",
        dir: "rtl",
        className: "animate-marquee-right-rtl",
      },
    ],
    defaultVariants: {
      side: "left",
      dir: "ltr",
      pauseOnHover: false,
    },
  }
)

interface MarqueeContentProps
  extends React.ComponentProps<"div">, useRender.ComponentProps<"div"> {}

function MarqueeContent(props: MarqueeContentProps) {
  const {
    className,
    render,
    ref,
    children,
    style: styleProp,
    ...contentProps
  } = props

  const context = useMarqueeContext(CONTENT_NAME)
  const composedRef = useMergedRefs(ref, context.setContent)

  const isVertical = context.orientation === "vertical"
  const isRtl = context.dir === "rtl"

  // Clones stay clickable but must not add a second tab stop per item
  React.useEffect(() => {
    context.rootRef.current
      ?.querySelectorAll(
        `[data-slot="marquee-clone"] :is(${FOCUSABLE_SELECTOR}):not([tabindex="-1"])`
      )
      .forEach((element) => element.setAttribute("tabindex", "-1"))
  }, [children, context.copies, context.rootRef])

  const style = React.useMemo(
    () => ({
      ...styleProp,
      animationDuration: "var(--marquee-duration)",
      animationDelay: "var(--marquee-delay)",
      animationIterationCount: "var(--marquee-loop-count)",
      animationDirection: context.reverse ? "reverse" : "normal",
    }),
    [styleProp, context.reverse]
  )

  const contentClassName = cn(
    marqueeContentVariants({
      side: context.side,
      dir: context.dir,
      pauseOnHover: context.pauseOnHover,
      className,
    }),
    isVertical && "flex-col",
    isVertical
      ? "mb-(--marquee-gap)"
      : isRtl
        ? "ml-(--marquee-gap)"
        : "mr-(--marquee-gap)"
  )

  const copyClassName = cn(
    "flex shrink-0 gap-(--marquee-gap)",
    isVertical && "flex-col"
  )

  const innerContent = (
    <>
      <div ref={composedRef} className={copyClassName}>
        {children}
      </div>
      {Array.from({ length: context.copies - 1 }, (_, i) => (
        <div
          key={i}
          data-slot="marquee-clone"
          aria-hidden="true"
          className={copyClassName}
        >
          {children}
        </div>
      ))}
    </>
  )

  const visibleElement = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: contentClassName,
        style,
        children: innerContent,
      },
      contentProps
    ),
    render,
    state: {
      slot: "marquee-content",
      orientation: context.orientation,
    },
  })

  return (
    <>
      {visibleElement}
      <div
        {...contentProps}
        id={undefined}
        aria-hidden="true"
        data-slot="marquee-clone"
        style={style}
        className={contentClassName}
      >
        {Array.from({ length: context.copies }, (_, i) => (
          <div key={i} className={copyClassName}>
            {children}
          </div>
        ))}
      </div>
    </>
  )
}

interface MarqueeItemProps
  extends React.ComponentProps<"div">, useRender.ComponentProps<"div"> {}

function MarqueeItem({ className, render, ...itemProps }: MarqueeItemProps) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { className: cn("shrink-0", className) },
      itemProps
    ),
    render,
    state: { slot: "marquee-item" },
  })
}

interface MarqueeEdgeProps
  extends
    VariantProps<typeof marqueeEdgeVariants>,
    React.ComponentProps<"div">,
    useRender.ComponentProps<"div"> {}

// Hidden during keyboard focus so it never covers the focused item
const marqueeEdgeVariants = cva(
  "pointer-events-none absolute z-10 transition-opacity group-has-focus-visible/marquee:opacity-0",
  {
    variants: {
      side: {
        left: "top-0 left-0 h-full bg-linear-to-r from-background to-transparent",
        right:
          "top-0 right-0 h-full bg-linear-to-l from-background to-transparent",
        top: "top-0 left-0 w-full bg-linear-to-b from-background to-transparent",
        bottom:
          "bottom-0 left-0 w-full bg-linear-to-t from-background to-transparent",
      },
      size: {
        default: "",
        sm: "",
        lg: "",
      },
    },
    compoundVariants: [
      {
        side: ["left", "right"],
        size: "default",
        className: "w-1/4",
      },
      {
        side: ["left", "right"],
        size: "sm",
        className: "w-1/6",
      },
      {
        side: ["left", "right"],
        size: "lg",
        className: "w-1/3",
      },
      {
        side: ["top", "bottom"],
        size: "default",
        className: "h-1/4",
      },
      {
        side: ["top", "bottom"],
        size: "sm",
        className: "h-1/6",
      },
      {
        side: ["top", "bottom"],
        size: "lg",
        className: "h-1/3",
      },
    ],
    defaultVariants: {
      size: "default",
    },
  }
)

function MarqueeEdge({
  side,
  size,
  className,
  render,
  ...edgeProps
}: MarqueeEdgeProps) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { className: cn(marqueeEdgeVariants({ side, size, className })) },
      edgeProps
    ),
    render,
    state: {
      slot: "marquee-edge",
      size: size ?? "default",
    },
  })
}

export { Marquee, MarqueeContent, MarqueeEdge, MarqueeItem, type MarqueeProps }
