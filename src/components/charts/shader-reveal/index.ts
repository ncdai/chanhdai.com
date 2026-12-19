import type { ReactNode } from "react"

import {
  ChartShaderReveal as ChartShaderRevealAnyEffect,
  type ChartShaderRevealProps,
} from "./chart-shader-reveal"

/**
 * Shader reveal for area / line charts: drop it in as a chart child. The light
 * rides the chart's own clip reveal, then wakes on hover.
 */
export const ChartShaderReveal: (props: ChartShaderRevealProps) => ReactNode =
  ChartShaderRevealAnyEffect

export type { ChartShaderRevealProps } from "./chart-shader-reveal"
export {
  SHADER_REVEAL_EFFECT_PARAMS,
  type ShaderRevealEffectParam,
  type ShaderRevealFx,
} from "./effect-params"
export { SHADER_REVEAL_EFFECTS, type ShaderRevealEffect } from "./effects"
export {
  SHADER_REVEAL_DEFAULTS,
  SHADER_REVEAL_PALETTES,
  type ShaderRevealLightProps,
  type ShaderRevealMode,
  type ShaderRevealPaletteName,
} from "./light"
export {
  ShaderStage,
  type ShaderStageProps,
  supportsHtmlInCanvas,
} from "./shader-stage"
export type { ShaderRevealAffect } from "./surface"
