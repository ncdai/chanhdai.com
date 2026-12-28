"use client"

import { useCallback, useEffect, useState } from "react"
import { play } from "@anaarsonist/ruido"
import { useWebHaptics } from "web-haptics/react"

export type CopyState = "idle" | "done" | "error"

export type UseCopyToClipboardOptions = {
  onCopySuccess?: (text: string) => void
  onCopyError?: (error: Error) => void
  resetDelay?: number
}

export function useCopyToClipboard({
  onCopySuccess,
  onCopyError,
  resetDelay = 1500,
}: UseCopyToClipboardOptions = {}) {
  // A new result restarts the timer even for consecutive successful copies.
  const [result, setResult] = useState<{ state: CopyState }>({ state: "idle" })
  const { trigger: haptic } = useWebHaptics()

  useEffect(() => {
    if (result.state === "idle") return
    const timer = setTimeout(() => setResult({ state: "idle" }), resetDelay)
    return () => clearTimeout(timer)
  }, [result, resetDelay])

  const copy = useCallback(
    async (text: string | (() => string)) => {
      let finalText: string
      try {
        finalText = typeof text === "function" ? text() : text
        await navigator.clipboard.writeText(finalText)
      } catch (error) {
        setResult({ state: "error" })
        haptic("error")
        play("error")
        onCopyError?.(error instanceof Error ? error : new Error("Copy failed"))
        return
      }

      setResult({ state: "done" })
      haptic("success")
      play("success", { emphasis: "subtle" })
      onCopySuccess?.(finalText)
    },
    [onCopySuccess, onCopyError, haptic]
  )

  return { state: result.state, copy } as const
}
