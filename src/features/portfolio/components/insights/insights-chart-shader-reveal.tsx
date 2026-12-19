"use client"

import { curveNatural } from "d3-shape"
import { useTheme } from "next-themes"

import { ChartShaderReveal } from "@/components/charts/shader-reveal"

export function InsightsChartShaderReveal() {
  const { resolvedTheme } = useTheme()

  return (
    <ChartShaderReveal
      effect="aurora"
      palette="ember"
      fill={false}
      curve={curveNatural}
      // Grid is drawn under the line; excluding it cuts dashes into the glow.
      affect={{ grid: true }}
      // Additive light barely shows on a light surface.
      blend={resolvedTheme === "dark" ? "plus-lighter" : "normal"}
    />
  )
}
