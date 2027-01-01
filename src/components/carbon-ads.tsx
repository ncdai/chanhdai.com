"use client"

import { useState } from "react"

import { CARBON_ADS } from "@/config/ads"
import { cn } from "@/lib/utils"
import { useIsClient } from "@/hooks/use-is-client"
import type { CarbonAdsProps } from "@/registry/components/carbon-ads"
import { CarbonAds as CarbonAdsPrimitive } from "@/registry/components/carbon-ads"

export function CarbonAds(props: Omit<CarbonAdsProps, "serve" | "placement">) {
  if (!CARBON_ADS) return null

  return (
    <CarbonAdsPrimitive
      serve={CARBON_ADS.serve}
      placement={CARBON_ADS.placement}
      {...props}
    />
  )
}

export function CarbonAdsDesktop() {
  return <DocCarbonAds mobile={false} />
}

export function CarbonAdsMobile() {
  return <DocCarbonAds mobile />
}

function DocCarbonAds({ mobile }: { mobile: boolean }) {
  const isClient = useIsClient()

  // Avoid reloading the ad on resize.
  const [isMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(width < 40rem)").matches
  )

  if (!CARBON_ADS) return null

  if (!isClient) {
    return (
      <div
        aria-hidden
        className={cn(
          "not-prose my-[1.25em] min-h-39",
          mobile ? "sm:hidden" : "max-sm:hidden"
        )}
      />
    )
  }

  if (mobile !== isMobile) return null

  return <CarbonAds className="not-prose my-[1.25em] flex justify-center" />
}
