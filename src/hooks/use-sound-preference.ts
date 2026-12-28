"use client"

import { play, setEnabled, unlock } from "@anaarsonist/ruido"
import { useAtom } from "jotai"
import { atomWithStorage } from "jotai/utils"

const soundEnabledAtom = atomWithStorage("soundEnabled", true)

export function useSoundPreference() {
  const [isSoundEnabled, setIsSoundEnabled] = useAtom(soundEnabledAtom)

  /** Call from a click or key handler: browsers only unlock audio there. */
  const toggleSound = () => {
    const nextEnabled = !isSoundEnabled
    setIsSoundEnabled(nextEnabled)
    setEnabled(nextEnabled)

    if (nextEnabled) {
      void unlock().then((unlocked) => {
        if (unlocked) play("toggle")
      })
    }

    return nextEnabled
  }

  return { isSoundEnabled, toggleSound }
}
