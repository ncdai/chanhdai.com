"use client"

import { createContext, use, useId, useMemo, useRef } from "react"
import type { ComponentProps, PointerEvent, ReactNode } from "react"
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react"
import type { MotionValue, Transition } from "motion/react"

import { cn } from "@/lib/utils"

export type PaymentCardBrandName = "visa" | "mastercard"

const VISA_PATTERN = /^4/
// Mastercard also issues from the 2-series, 2221 to 2720.
const MASTERCARD_PATTERN =
  /^(5[1-5]|222[1-9]|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)/

/** Detects the card network from the leading digits of a card number. */
export function getPaymentCardBrand(
  number: string
): PaymentCardBrandName | null {
  const digits = number.replace(/\D/g, "")
  if (VISA_PATTERN.test(digits)) return "visa"
  if (MASTERCARD_PATTERN.test(digits)) return "mastercard"
  return null
}

// Every pointer move restarts a short spring from the current velocity, so the
// card keeps up with the pointer without snapping. Leaving settles slower.
const FOLLOW_SPRING: Transition = {
  type: "spring",
  visualDuration: 0.12,
  bounce: 0,
}
const SETTLE_SPRING: Transition = {
  type: "spring",
  visualDuration: 0.5,
  bounce: 0,
}
const GLARE_FADE: Transition = { duration: 0.25, ease: "easeOut" }

const PaymentCardContext = createContext<{ flipped: boolean } | null>(null)

type PaymentCardTiltContextValue = {
  /** Pointer position across the card, from 0 to 1. */
  x: MotionValue<number>
  y: MotionValue<number>
  glareOpacity: MotionValue<number>
  rotateX: MotionValue<number>
  rotateY: MotionValue<number>
  shouldTilt: boolean
  move: (x: number, y: number) => void
  reset: () => void
}

const PaymentCardTiltContext =
  createContext<PaymentCardTiltContextValue | null>(null)

function usePaymentCard() {
  const context = use(PaymentCardContext)
  if (!context) {
    throw new Error("PaymentCard parts must be used within <PaymentCard>")
  }
  return context
}

export type PaymentCardProps = ComponentProps<"div"> & {
  /** Shows the back of the card. */
  flipped?: boolean
}

export function PaymentCard({
  flipped = false,
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: PaymentCardProps) {
  const tilt = use(PaymentCardTiltContext)

  // The root listens and an inner layer turns, so a tilted edge never slips
  // out from under the pointer.
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    onPointerMove?.(event)
    // A finger on the card is usually scrolling the page.
    if (!tilt || event.pointerType === "touch") return

    const rect = event.currentTarget.getBoundingClientRect()
    tilt.move(
      (event.clientX - rect.left) / rect.width,
      (event.clientY - rect.top) / rect.height
    )
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    onPointerLeave?.(event)
    tilt?.reset()
  }

  return (
    <PaymentCardContext value={{ flipped }}>
      <div
        data-slot="payment-card"
        data-flipped={flipped || undefined}
        className={cn(
          "group/payment-card @container w-86 max-w-full select-none",
          className
        )}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...props}
      >
        {/* ISO/IEC 7810 ID-1, 85.60 x 53.98 mm. One spacing step is 1 mm, so
            parts sit at their measurements. */}
        <motion.div
          className="aspect-[85.6/53.98] [--spacing:calc(100cqw/85.6)] perspective-[300cqw]"
          style={
            tilt?.shouldTilt
              ? {
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                  transformPerspective: 1000,
                }
              : undefined
          }
        >
          {/* Kept on its own layer, or text shifts a pixel as the flip starts. */}
          <div className="relative size-full transform-3d motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)] motion-safe:will-change-transform motion-safe:group-data-flipped/payment-card:rotate-y-180">
            {children}
            <PaymentCardEdge side="left" />
            <PaymentCardEdge side="right" />
          </div>
        </motion.div>
      </div>
    </PaymentCardContext>
  )
}

// The 0.76 mm side seen mid-flip. It faces outward with its back hidden, or
// perspective shows a sliver of it at rest.
function PaymentCardEdge({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden
      data-slot="payment-card-edge"
      data-side={side}
      className="absolute inset-y-[3.7cqw] w-[0.89cqw] -translate-x-1/2 bg-muted-foreground backface-hidden data-[side=left]:left-0 data-[side=left]:-rotate-y-90 data-[side=right]:left-full data-[side=right]:rotate-y-90 motion-reduce:hidden"
    />
  )
}

function PaymentCardFace({
  className,
  turnedAway,
  ...props
}: ComponentProps<"div"> & { turnedAway: boolean }) {
  return (
    <div
      inert={turnedAway}
      className={cn(
        "absolute inset-0 overflow-hidden rounded-[3.7cqw] bg-muted text-foreground inset-ring inset-ring-foreground/10 backface-hidden",
        "motion-reduce:transition-opacity motion-reduce:duration-300",
        className
      )}
      {...props}
    />
  )
}

export function PaymentCardFront({
  className,
  ...props
}: ComponentProps<"div">) {
  const { flipped } = usePaymentCard()

  return (
    <PaymentCardFace
      data-slot="payment-card-front"
      turnedAway={flipped}
      className={cn(
        "motion-safe:transform-[translateZ(--spacing(0.38))] motion-reduce:group-data-flipped/payment-card:opacity-0",
        className
      )}
      {...props}
    />
  )
}

export function PaymentCardBack({
  className,
  ...props
}: ComponentProps<"div">) {
  const { flipped } = usePaymentCard()

  return (
    <PaymentCardFace
      data-slot="payment-card-back"
      turnedAway={!flipped}
      className={cn(
        "motion-safe:transform-[rotateY(180deg)_translateZ(--spacing(0.38))]",
        "motion-reduce:opacity-0 motion-reduce:group-data-flipped/payment-card:opacity-100",
        className
      )}
      {...props}
    />
  )
}

export type PaymentCardTiltProps = {
  children: ReactNode
  /** The steepest tilt, in degrees, reached at the card's edges. */
  maxTilt?: number
}

/** Tilts the card toward a mouse or pen, and drives `PaymentCardGlare`. */
export function PaymentCardTilt({
  maxTilt = 8,
  children,
}: PaymentCardTiltProps) {
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const glareOpacity = useMotionValue(0)
  const isHoveringRef = useRef(false)

  // The side under the pointer sinks away from it.
  const rotateX = useTransform(y, [0, 1], [maxTilt, -maxTilt])
  const rotateY = useTransform(x, [0, 1], [-maxTilt, maxTilt])

  const shouldReduceMotion = useReducedMotion()

  const context = useMemo<PaymentCardTiltContextValue>(
    () => ({
      x,
      y,
      glareOpacity,
      rotateX,
      rotateY,
      // Light that follows the pointer stays, since nothing moves.
      shouldTilt: !shouldReduceMotion,
      move: (nextX, nextY) => {
        animate(x, nextX, FOLLOW_SPRING)
        animate(y, nextY, FOLLOW_SPRING)
        if (!isHoveringRef.current) {
          isHoveringRef.current = true
          animate(glareOpacity, 1, GLARE_FADE)
        }
      },
      reset: () => {
        isHoveringRef.current = false
        animate(x, 0.5, SETTLE_SPRING)
        animate(y, 0.5, SETTLE_SPRING)
        animate(glareOpacity, 0, GLARE_FADE)
      },
    }),
    [x, y, glareOpacity, rotateX, rotateY, shouldReduceMotion]
  )

  return (
    <PaymentCardTiltContext value={context}>{children}</PaymentCardTiltContext>
  )
}

export function PaymentCardGlare({
  className,
  style,
  ...props
}: ComponentProps<typeof motion.div>) {
  const tilt = use(PaymentCardTiltContext)
  if (!tilt) {
    throw new Error("PaymentCardGlare must be used within <PaymentCardTilt>")
  }

  // Turned twice when flipped, so the back reads left to right like the front.
  const x = useTransform(tilt.x, (value) => value * 100)
  const y = useTransform(tilt.y, (value) => value * 100)
  const background = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, rgb(255 255 255 / 0.3), transparent 60%)`

  return (
    <motion.div
      aria-hidden
      data-slot="payment-card-glare"
      className={cn("pointer-events-none absolute inset-0 z-10", className)}
      style={{ background, opacity: tilt.glareOpacity, ...style }}
      {...props}
    />
  )
}

export function PaymentCardIssuer({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="payment-card-issuer"
      className={cn(
        "absolute top-6 left-8 flex items-center gap-1.5 text-[4.5cqw] leading-none font-semibold [&_svg]:h-[5.5cqw] [&_svg]:w-auto",
        className
      )}
      {...props}
    />
  )
}

// The plate wraps the contacts, which ISO/IEC 7816-2 starts 10.25 mm in and
// 19.23 mm down.
export function PaymentCardChip({
  className,
  ...props
}: ComponentProps<"svg">) {
  const id = useId()
  const sheenId = `${id}-sheen`

  return (
    <svg
      aria-hidden
      data-slot="payment-card-chip"
      viewBox="0 0 12 10"
      className={cn("absolute top-19 left-9 w-12", className)}
      {...props}
    >
      <defs>
        <linearGradient id={sheenId} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="white" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="black" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect width="12" height="10" rx="1.6" className="fill-current/80" />
      <rect width="12" height="10" rx="1.6" fill={`url(#${sheenId})`} />
      <g fill="none" strokeWidth="0.25" stroke="rgb(0 0 0 / 0.3)">
        <path d="M0 2.5H4V0M8 0V2.5H12M0 7.5H4V10M8 10V7.5H12M0 5H4M8 5H12" />
        <rect x="4" y="2.5" width="4" height="5" rx="0.8" />
      </g>
    </svg>
  )
}

export function PaymentCardContactless({
  className,
  ...props
}: ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden
      data-slot="payment-card-contactless"
      viewBox="0.5 0.5 5 9"
      fill="none"
      strokeWidth="0.6"
      strokeLinecap="round"
      className={cn("absolute top-20 left-24 h-8 stroke-current", className)}
      {...props}
    >
      <path d="M0.92 3.82A1.5 1.5 0 0 1 0.92 6.18M1.69 2.83A2.75 2.75 0 0 1 1.69 7.17M2.46 1.85A4 4 0 0 1 2.46 8.15M3.23 0.86A5.25 5.25 0 0 1 3.23 9.14" />
    </svg>
  )
}

// A foil band across the glyphs, lit on top and shaded below. Clearing only the
// fill keeps `currentColor` for the gradient.
function Embossed({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "font-mono font-medium tracking-wide whitespace-nowrap uppercase tabular-nums",
        "bg-[linear-gradient(currentColor_20%,color-mix(in_oklab,currentColor_55%,transparent)_55%,currentColor_90%)] bg-clip-text [-webkit-text-fill-color:transparent]",
        "filter-[drop-shadow(0_-0.12cqw_0_rgb(255_255_255/0.45))_drop-shadow(0_0.18cqw_0.06cqw_rgb(0_0_0/0.55))]",
        className
      )}
      {...props}
    />
  )
}

export type PaymentCardNumberProps = Omit<ComponentProps<"div">, "children"> & {
  /** The card number. Spaces are ignored, and it prints in groups of four. */
  value: string
  /** Hides every digit except the last four. */
  masked?: boolean
}

export function PaymentCardNumber({
  value,
  masked = false,
  className,
  ...props
}: PaymentCardNumberProps) {
  const compact = value.replace(/\s/g, "")
  const shown = masked
    ? compact.slice(0, -4).replace(/./g, "•") + compact.slice(-4)
    : compact
  const groups = shown.match(/.{1,4}/g) ?? []

  return (
    <div
      data-slot="payment-card-number"
      className={cn(
        "absolute top-32 left-8 flex gap-[3.25cqw] text-[6.25cqw] leading-none",
        className
      )}
      {...props}
    >
      {groups.map((group, index) => (
        // Screen readers would read every bullet aloud.
        <Embossed key={index} aria-hidden={/^•+$/.test(group) || undefined}>
          {group}
        </Embossed>
      ))}
    </div>
  )
}

export type PaymentCardExpiryProps = ComponentProps<"div"> & {
  /** Printed beside the date, one word per line. */
  label?: string
}

export function PaymentCardExpiry({
  label = "Valid thru",
  className,
  children,
  ...props
}: PaymentCardExpiryProps) {
  return (
    <div
      data-slot="payment-card-expiry"
      className={cn(
        "absolute top-39 left-31 flex items-center gap-1.5 leading-none",
        className
      )}
      {...props}
    >
      <span className="w-min text-[1.75cqw] leading-tight font-medium uppercase opacity-80">
        {label}
      </span>
      <Embossed className="text-[4.5cqw]">{children}</Embossed>
    </div>
  )
}

export function PaymentCardName({
  className,
  children,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="payment-card-name"
      className={cn(
        "absolute bottom-5 left-8 max-w-46 truncate text-[4.25cqw] leading-none",
        className
      )}
      {...props}
    >
      <Embossed>{children}</Embossed>
    </div>
  )
}

const BRANDS = {
  visa: {
    title: "Visa",
    viewBox: "0 7.75 24 8.5",
    className: "w-18 fill-current",
    Mark: VisaMark,
  },
  mastercard: {
    title: "Mastercard",
    viewBox: "0 0 24 14.832",
    className: "w-15",
    Mark: MastercardMark,
  },
} satisfies Record<PaymentCardBrandName, object>

export type PaymentCardBrandProps = Omit<ComponentProps<"svg">, "children"> & {
  brand: PaymentCardBrandName
}

export function PaymentCardBrand({
  brand,
  className,
  ...props
}: PaymentCardBrandProps) {
  const titleId = useId()
  const { title, viewBox, className: brandClassName, Mark } = BRANDS[brand]

  return (
    <svg
      role="img"
      aria-labelledby={titleId}
      data-slot="payment-card-brand"
      data-brand={brand}
      viewBox={viewBox}
      className={cn("absolute right-6 bottom-5", brandClassName, className)}
      {...props}
    >
      <title id={titleId}>{title}</title>
      <Mark />
    </svg>
  )
}

function VisaMark() {
  return (
    <path d="M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z" />
  )
}

// Brand colors are fixed by Mastercard's guidelines, so they skip the theme.
function MastercardMark() {
  const clipId = useId()

  return (
    <>
      <defs>
        <clipPath id={clipId}>
          <circle cx="7.416" cy="7.416" r="7.416" />
        </clipPath>
      </defs>
      <circle cx="7.416" cy="7.416" r="7.416" fill="#eb001b" />
      <circle cx="16.584" cy="7.416" r="7.416" fill="#f79e1b" />
      <circle
        cx="16.584"
        cy="7.416"
        r="7.416"
        fill="#ff5f00"
        clipPath={`url(#${clipId})`}
      />
    </>
  )
}

// ISO/IEC 7811-2 keeps the stripe within 5.54 mm of the top edge. Scoped dark
// so it stays near black in either theme, with a sheen to stand out on a black
// card.
export function PaymentCardMagstripe({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="payment-card-magstripe"
      className={cn(
        "dark absolute inset-x-0 top-5 h-12 bg-background bg-linear-to-b from-foreground/15 via-foreground/5 to-foreground/10 inset-ring inset-ring-foreground/10",
        className
      )}
      {...props}
    />
  )
}

// Panels are tints of the text color, so they contrast with any card face.
export function PaymentCardSignature({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="payment-card-signature"
      className={cn(
        "absolute top-22 left-8 flex h-8.5 w-50 items-center bg-current/15 px-2",
        "bg-[repeating-linear-gradient(-45deg,transparent_0_0.6cqw,color-mix(in_oklab,currentColor_10%,transparent)_0.6cqw_1.2cqw)]",
        className
      )}
      {...props}
    />
  )
}

export function PaymentCardCvv({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="payment-card-cvv"
      className={cn(
        "absolute top-22 left-59 flex h-8.5 w-11 items-center justify-center bg-current/15 font-mono text-[3.5cqw] leading-none italic tabular-nums",
        className
      )}
      {...props}
    />
  )
}
