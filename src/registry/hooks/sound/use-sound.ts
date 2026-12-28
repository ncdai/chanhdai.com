"use client"

import { useCallback, useEffect, useMemo, useState } from "react"

import { createSoundPlayer } from "@/registry/lib/sound/sound-engine"
import type {
  PlayFunction,
  UseSoundOptions,
  UseSoundReturn,
} from "@/registry/lib/sound/sound-types"

export function useSound(
  url: string,
  options: UseSoundOptions = {}
): UseSoundReturn {
  const {
    volume = 1,
    playbackRate,
    interrupt,
    soundEnabled = true,
    lazy = false,
    onPlay,
    onEnd,
    onPause,
    onStop,
  } = options

  const [isPlaying, setIsPlaying] = useState(false)
  const player = useMemo(() => createSoundPlayer(url, setIsPlaying), [url])

  useEffect(() => {
    if (!soundEnabled) return
    return () => player.stop()
  }, [player, soundEnabled])

  useEffect(() => {
    if (soundEnabled && !lazy) void player.preload()
  }, [player, soundEnabled, lazy])

  useEffect(() => {
    player.setVolume(volume)
  }, [player, volume])

  const stop = useCallback(() => {
    player.stop()
    onStop?.()
  }, [player, onStop])

  const play: PlayFunction = useCallback(
    (overrides) => {
      if (!soundEnabled) return

      void player.play({
        volume: overrides?.volume ?? volume,
        playbackRate: overrides?.playbackRate ?? playbackRate,
        onlyIfReady: overrides?.onlyIfReady,
        interrupt,
        onPlay,
        onEnd,
        onStop,
      })
    },
    [
      soundEnabled,
      player,
      volume,
      playbackRate,
      interrupt,
      onPlay,
      onEnd,
      onStop,
    ]
  )

  const pause = useCallback(() => {
    stop()
    onPause?.()
  }, [stop, onPause])

  return [play, { stop, pause, isPlaying }] as const
}
