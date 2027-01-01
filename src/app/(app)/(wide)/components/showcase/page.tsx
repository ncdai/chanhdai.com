import type { Metadata } from "next"
import Link from "next/link"
import { DashboardSquare02Icon, More01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { X_HANDLE } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { Button } from "@/components/ds/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ds/ui/tooltip"
import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading"
import { RemountOnThemeChange } from "@/components/remount-on-theme-change"
import AppleHelloEffectAllDemo from "@/registry/examples/apple-hello-effect-languages-demo"
import BrandAssetsMenuDemo from "@/registry/examples/brand-assets-menu-demo"
import ChevronsUpDownIconDemo from "@/registry/examples/chevrons-up-down-icon-demo"
import CodeBlockCommandDemo from "@/registry/examples/code-block-command-demo"
import CopyButtonDemo from "@/registry/examples/copy-button-demo"
import DotGridSpotlightDemo from "@/registry/examples/dot-grid-spotlight-demo"
import ElasticSliderDemo from "@/registry/examples/elastic-slider-demo"
import FluidGradientTextDemo from "@/registry/examples/fluid-gradient-text-demo"
import FoldableDemo from "@/registry/examples/foldable-demo"
import GitHubContributionsDemo from "@/registry/examples/github-contributions-demo"
import GlowCardGridDemo from "@/registry/examples/glow-card-grid-demo"
import IconSwapDemo from "@/registry/examples/icon-swap-demo"
import IpodClassicDemo from "@/registry/examples/ipod-classic-demo"
import JpgCardHolderDemo from "@/registry/examples/jpg-card-holder-demo"
import LogosSwapDemo from "@/registry/examples/logos-swap-demo"
import MiddleTruncationDemo from "@/registry/examples/middle-truncation-demo"
import MobiusLoopIconDemo from "@/registry/examples/mobius-loop-icon-demo"
import ScrollFadeEffectDemo from "@/registry/examples/scroll-fade-effect-demo"
import ShimmeringTextDemo2 from "@/registry/examples/shimmering-text-demo-02"
import SlideToUnlockDemo from "@/registry/examples/slide-to-unlock-demo"
import SpotlightLogoDemo from "@/registry/examples/spotlight-logo-demo"
import StatusButtonDemo from "@/registry/examples/status-button-demo"
import SwipeActionsDemo from "@/registry/examples/swipe-actions-demo"
import TestimonialSpotlightDemo from "@/registry/examples/testimonial-spotlight-demo"
import TestimonialsMarqueeDemo from "@/registry/examples/testimonials-marquee-demo"
import TextSwapDemo from "@/registry/examples/text-swap-demo"
import ThemeToggleEffectDemo from "@/registry/examples/theme-toggle-effect-demo"
import TwemojiDemo from "@/registry/examples/twemoji-demo"
import WalletDemo from "@/registry/examples/wallet-demo"
import WheelPickerDemo from "@/registry/examples/wheel-picker-demo"

import { GridItem } from "./grid-item"

const title = "Component Showcase"
const description = "Pixel-perfect, uniquely crafted."

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/components/showcase",
  },
  openGraph: {
    url: "/components/showcase",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [ogImage],
  },
}

export default function ComponentsShowcasePage() {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Components",
            href: "/components",
          },
          {
            name: "Component Showcase",
            href: "/components/showcase",
          },
        ])}
      />

      <PageHeading>
        <PageHeadingTagline>Component Showcase</PageHeadingTagline>
        <PageHeadingTitle>Pixel-perfect, uniquely crafted.</PageHeadingTitle>
      </PageHeading>

      <div className="flex items-center justify-end gap-1 p-1">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                className="size-7 border-none text-muted-foreground"
                variant="ghost"
                size="icon-sm"
                nativeButton={false}
                render={<Link href="/components" />}
                aria-label="List"
              >
                <HugeiconsIcon icon={More01Icon} strokeWidth={1.75} />
              </Button>
            }
          />
          <TooltipContent>
            <p>List</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                className="size-7"
                variant="outline"
                size="icon-sm"
                aria-label="Showcase"
              >
                <HugeiconsIcon
                  icon={DashboardSquare02Icon}
                  strokeWidth={1.75}
                />
              </Button>
            }
          />
          <TooltipContent>
            <p>Showcase</p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="screen-line-bottom h-px" />

      <div className="grid grid-flow-dense auto-rows-[minmax(--spacing(52),auto)] grid-cols-1 gap-1 p-1 md:grid-cols-2 lg:grid-cols-3">
        <GridItem slug="apple-hello-effect" className="md:row-span-2">
          <AppleHelloEffectAllDemo />
        </GridItem>

        <GridItem slug="slide-to-unlock">
          <RemountOnThemeChange>
            <SlideToUnlockDemo />
          </RemountOnThemeChange>
        </GridItem>

        <GridItem slug="theme-toggle-effect">
          <ThemeToggleEffectDemo />
        </GridItem>

        <GridItem slug="elastic-slider" className="md:row-span-2">
          <ElasticSliderDemo />
        </GridItem>

        <GridItem
          slug="wallet"
          className="md:row-span-3"
          contentClassName="*:max-w-xs"
        >
          <WalletDemo />
        </GridItem>

        <GridItem
          slug="react-wheel-picker"
          className="md:row-span-2"
          contentClassName="**:data-rwp-wrapper:rounded-xl"
        >
          <WheelPickerDemo />
        </GridItem>

        <GridItem slug="testimonial-spotlight">
          <TestimonialSpotlightDemo />
        </GridItem>

        <GridItem
          slug="github-contributions"
          className="md:col-span-2 md:row-span-2"
          contentClassName="px-0"
        >
          <GitHubContributionsDemo />
        </GridItem>

        <GridItem
          slug="middle-truncation"
          className="md:row-span-3"
          contentClassName="*:h-auto!"
        >
          <MiddleTruncationDemo />
        </GridItem>

        <GridItem slug="text-swap">
          <TextSwapDemo />
        </GridItem>

        <GridItem slug="copy-button">
          <CopyButtonDemo />
        </GridItem>

        <GridItem
          slug="logos-swap"
          className="md:col-span-2 lg:col-span-3"
          contentClassName="lg:*:max-w-none lg:*:[--column-count:6]"
        >
          <LogosSwapDemo />
        </GridItem>

        <GridItem
          slug="jpg-card-holder"
          className="md:row-span-2"
          contentClassName="pt-18 pb-7 *:w-40 sm:*:w-44"
        >
          <JpgCardHolderDemo />
        </GridItem>

        <GridItem slug="brand-assets-menu">
          <BrandAssetsMenuDemo />
        </GridItem>

        <GridItem
          slug="code-block-command"
          contentClassName="[--code:var(--surface)]"
        >
          <CodeBlockCommandDemo />
        </GridItem>

        <GridItem slug="swipe-actions" className="md:row-span-3">
          <SwipeActionsDemo />
        </GridItem>

        <GridItem slug="status-button">
          <StatusButtonDemo />
        </GridItem>

        <GridItem slug="icon-swap">
          <IconSwapDemo />
        </GridItem>

        <GridItem slug="twemoji" contentClassName="py-4">
          <TwemojiDemo />
        </GridItem>

        <GridItem slug="shimmering-text">
          <ShimmeringTextDemo2 />
        </GridItem>

        <div className="grid grid-cols-2 gap-1">
          <GridItem slug="mobius-loop-icon">
            <MobiusLoopIconDemo />
          </GridItem>

          <GridItem slug="chevrons-up-down-icon">
            <ChevronsUpDownIconDemo />
          </GridItem>
        </div>

        <GridItem slug="foldable" className="md:col-span-2 md:row-span-4">
          <FoldableDemo />
        </GridItem>

        <GridItem
          slug="ipod-classic"
          className="md:row-span-4"
          contentClassName="*:max-w-xs"
        >
          <IpodClassicDemo />
        </GridItem>

        <GridItem
          slug="fluid-gradient-text"
          className="md:col-span-2 md:row-span-2"
        >
          <FluidGradientTextDemo />
        </GridItem>

        <GridItem slug="spotlight-logo" className="md:row-span-2">
          <SpotlightLogoDemo />
        </GridItem>

        <GridItem
          slug="testimonials-marquee"
          className="md:col-span-2 lg:col-span-3"
          contentClassName="overflow-hidden px-0"
        >
          <TestimonialsMarqueeDemo />
        </GridItem>

        <GridItem slug="glow-card-grid" className="md:col-span-2 md:row-span-3">
          <GlowCardGridDemo />
        </GridItem>

        <GridItem
          slug="scroll-fade-effect"
          className="md:row-span-2"
          contentClassName="**:data-[slot=scroll-fade-effect-demo]:rounded-xl"
        >
          <ScrollFadeEffectDemo />
        </GridItem>

        <GridItem
          slug="dot-grid-spotlight"
          contentClassName="items-stretch overflow-clip p-0 *:aspect-auto *:w-full *:rounded-none *:border-none"
        >
          <DotGridSpotlightDemo />
        </GridItem>
      </div>
    </>
  )
}
