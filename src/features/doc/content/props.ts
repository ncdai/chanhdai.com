import type { ComponentProps } from "react"
import type { motion } from "motion/react"

import type { Button } from "@/components/ui/button"
import type {
  AppleAccordionItem,
  AppleAccordionRoot,
} from "@/registry/components/apple-accordion"
import type {
  AppleCarouselControls,
  AppleCarouselRoot,
} from "@/registry/components/apple-carousel"
import type { AppleHelloEffectEnglish } from "@/registry/components/apple-hello-effect/apple-hello-effect-english"
import type { Bookshelf, BookshelfItem } from "@/registry/components/bookshelf"
import type { CopyButton } from "@/registry/components/copy-button"
import type { CoverFlow, CoverFlowItem } from "@/registry/components/cover-flow"
import type { GitHubContributions } from "@/registry/components/github-contributions"
import type {
  GlowCard,
  GlowCardGrid,
} from "@/registry/components/glow-card-grid/glow-card-grid"
import type { IpodClassic } from "@/registry/components/ipod-classic"
import type { LogosFlip } from "@/registry/components/logos-flip"
import type { LogosSwap } from "@/registry/components/logos-swap"
import type { LogosWave } from "@/registry/components/logos-wave"
import type { MiddleTruncation } from "@/registry/components/middle-truncation/middle-truncation"
import type {
  PaymentCard,
  PaymentCardBrand,
  PaymentCardExpiry,
  PaymentCardNumber,
  PaymentCardTilt,
} from "@/registry/components/payment-card"
import type { ScrollFadeEffect } from "@/registry/components/scroll-fade-effect"
import type { ShimmeringText } from "@/registry/components/shimmering-text"
import type {
  SlideToUnlock,
  SlideToUnlockText,
} from "@/registry/components/slide-to-unlock"
import type { SpinningCircularText } from "@/registry/components/spinning-circular-text"
import type { StatusButton } from "@/registry/components/status-button"
import type { TestimonialSpotlight } from "@/registry/components/testimonial-spotlight"
import type { TextScroll } from "@/registry/components/text-scroll"
import type { TimescaleRoot } from "@/registry/components/timescale"

// `defaultValue` and `value` are also native attributes of the div and li,
// so they stay out of the exclusion to keep the component's own props.
export type AppleAccordionRootProps = Omit<
  ComponentProps<typeof AppleAccordionRoot>,
  Exclude<keyof ComponentProps<"div">, "defaultValue"> | "render"
>

export type AppleAccordionItemProps = Omit<
  ComponentProps<typeof AppleAccordionItem>,
  Exclude<keyof ComponentProps<"li">, "value"> | "render"
>

// `defaultValue` is also a native attribute of the div, so it stays out of the
// exclusion to keep the component's own prop.
export type BookshelfProps = Omit<
  ComponentProps<typeof Bookshelf>,
  Exclude<keyof ComponentProps<"div">, "defaultValue"> | "render"
>

export type BookshelfItemProps = Omit<
  ComponentProps<typeof BookshelfItem>,
  keyof ComponentProps<"div"> | "render"
>

export type CoverFlowProps = Omit<
  ComponentProps<typeof CoverFlow>,
  Exclude<keyof ComponentProps<"div">, "defaultValue">
>

export type CoverFlowItemProps = Omit<
  ComponentProps<typeof CoverFlowItem>,
  keyof ComponentProps<"div">
>

export type AppleCarouselRootProps = Omit<
  ComponentProps<typeof AppleCarouselRoot>,
  keyof ComponentProps<"div">
>

export type AppleCarouselControlsProps = Omit<
  ComponentProps<typeof AppleCarouselControls>,
  keyof ComponentProps<"div">
>

export type AppleHelloEffectProps = Omit<
  ComponentProps<typeof AppleHelloEffectEnglish>,
  keyof Omit<ComponentProps<typeof motion.svg>, "onAnimationComplete">
>

export type ShimmeringTextProps = Omit<
  ComponentProps<typeof ShimmeringText>,
  keyof ComponentProps<typeof motion.span>
>

export type SlideToUnlockRootProps = Omit<
  ComponentProps<typeof SlideToUnlock>,
  keyof ComponentProps<"div">
>

export type SlideToUnlockTextProps = Omit<
  ComponentProps<typeof SlideToUnlockText>,
  keyof Omit<ComponentProps<typeof motion.div>, "children">
>

export type ScrollFadeEffectProps = Omit<
  ComponentProps<typeof ScrollFadeEffect>,
  keyof ComponentProps<"div">
>

export type CopyButtonProps = Omit<
  ComponentProps<typeof CopyButton>,
  keyof ComponentProps<typeof Button>
>

export type HapticProps = {
  /**
   * Trigger haptic feedback on mobile devices.
   * Uses Vibration API on Android/modern browsers, and iOS checkbox trick on iOS.
   *
   * @param pattern - Vibration duration (ms) or pattern.
   * Custom patterns only work on Android devices. iOS uses fixed feedback.
   * See [Vibration API](https://developer.mozilla.org/docs/Web/API/Vibration_API)
   *
   * @example
   *
   * ```tsx
   * import { haptic } from "@/lib/haptic"
   *
   * <Button onClick={() => haptic()}>Haptic</Button>
   * ```
   */
  haptic: (pattern?: number | number[]) => void
}

export type TestimonialSpotlightProps = Omit<
  ComponentProps<typeof TestimonialSpotlight>,
  keyof Omit<
    React.ComponentPropsWithoutRef<"div">,
    "children" | "className" | "style" | "onMouseMove"
  >
>

export type GlowCardGridProps = Omit<
  ComponentProps<typeof GlowCardGrid>,
  keyof Omit<ComponentProps<"div">, "children">
>

export type GlowCardProps = ComponentProps<typeof GlowCard>

export type LogosFlipProps = Omit<
  ComponentProps<typeof LogosFlip>,
  keyof Omit<ComponentProps<"div">, "children">
>

export type LogosSwapProps = Omit<
  ComponentProps<typeof LogosSwap>,
  keyof Omit<ComponentProps<"div">, "children">
>

export type LogosWaveProps = Omit<
  ComponentProps<typeof LogosWave>,
  keyof Omit<ComponentProps<"div">, "children">
>

export type MiddleTruncationProps = Omit<
  ComponentProps<typeof MiddleTruncation>,
  keyof Omit<ComponentProps<"span">, "children" | "className">
>

export type TextScrollProps = Omit<
  ComponentProps<typeof TextScroll>,
  keyof Omit<ComponentProps<"div">, "children" | "className">
>

export type GitHubContributionsProps = ComponentProps<
  typeof GitHubContributions
>

export type SpinningCircularTextProps = Omit<
  ComponentProps<typeof SpinningCircularText>,
  keyof ComponentProps<"div">
>

export type TimescaleRootProps = Omit<
  ComponentProps<typeof TimescaleRoot>,
  keyof ComponentProps<"div">
>

export type StatusButtonProps = Omit<
  ComponentProps<typeof StatusButton>,
  Exclude<keyof ComponentProps<typeof Button>, "onClick">
>

export type IpodClassicProps = Omit<
  ComponentProps<typeof IpodClassic>,
  keyof ComponentProps<"div">
>

export type PaymentCardProps = Omit<
  ComponentProps<typeof PaymentCard>,
  keyof ComponentProps<"div">
>

export type PaymentCardNumberProps = Omit<
  ComponentProps<typeof PaymentCardNumber>,
  keyof ComponentProps<"div">
>

export type PaymentCardExpiryProps = Omit<
  ComponentProps<typeof PaymentCardExpiry>,
  keyof ComponentProps<"div">
>

export type PaymentCardBrandProps = Omit<
  ComponentProps<typeof PaymentCardBrand>,
  keyof ComponentProps<"svg">
>

export type PaymentCardTiltProps = Omit<
  ComponentProps<typeof PaymentCardTilt>,
  "children"
>
