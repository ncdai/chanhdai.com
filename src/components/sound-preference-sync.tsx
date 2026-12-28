"use client"

import { useEffect } from "react"
import { setEnabled } from "@anaarsonist/ruido"

import { useSoundPreference } from "@/hooks/use-sound-preference"

/** Applies the saved sound preference to ruido, which stores nothing itself. */
export function SoundPreferenceSync() {
  const { isSoundEnabled } = useSoundPreference()

  useEffect(() => {
    setEnabled(isSoundEnabled)
  }, [isSoundEnabled])

  return null
}
