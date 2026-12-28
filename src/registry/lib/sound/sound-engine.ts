import type { PlayOverrides, UseSoundOptions } from "./sound-types"

type PlaybackOptions = PlayOverrides &
  Pick<UseSoundOptions, "interrupt" | "onPlay" | "onEnd" | "onStop">

let audioContext: AudioContext | null = null

// Cache the Promise itself to deduplicate concurrent fetch calls for the same URL.
const bufferCache = new Map<string, Promise<AudioBuffer>>()

export function getAudioContext(): AudioContext {
  if (!audioContext || audioContext.state === "closed") {
    audioContext = new AudioContext()
  }
  return audioContext
}

export function fetchAndDecodeAudio(url: string): Promise<AudioBuffer> {
  const cached = bufferCache.get(url)
  if (cached) return cached

  const ctx = getAudioContext()

  const promise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to fetch audio: ${res.status}`)
      return res.arrayBuffer()
    })
    .then((data) => ctx.decodeAudioData(data))
    .catch((err) => {
      // Remove failed entry so subsequent calls can retry.
      bufferCache.delete(url)
      throw err
    })

  bufferCache.set(url, promise)
  return promise
}

// Share decoded audio across instances, but keep playback local to each hook.
export function createSoundPlayer(
  url: string,
  setPlaying: (playing: boolean) => void
) {
  const sources = new Map<AudioBufferSourceNode, GainNode>()
  let buffer: AudioBuffer | undefined
  let generation = 0

  async function preload() {
    if (buffer) return
    try {
      buffer = await fetchAndDecodeAudio(url)
    } catch {
      // Audio is optional. A later interaction can retry the load.
    }
  }

  function stop() {
    // Invalidate pending plays without cancelling another player's shared fetch.
    generation++
    if (!sources.size) return

    for (const source of sources.keys()) {
      source.onended = null
      source.stop()
    }
    sources.clear()
    setPlaying(false)
  }

  async function play(options: PlaybackOptions = {}) {
    if (!buffer && options.onlyIfReady) {
      void preload()
      return
    }

    if (options.interrupt) {
      const wasPlaying = sources.size > 0
      stop()
      if (wasPlaying) options.onStop?.()
    }

    const request = generation
    try {
      const ctx = getAudioContext()
      // Resume in the user gesture, before waiting for a lazy fetch.
      const resume = ctx.state === "suspended" ? ctx.resume() : undefined
      if (!buffer || resume) await Promise.all([preload(), resume])
      if (request !== generation || !buffer) return

      const source = ctx.createBufferSource()
      const gain = ctx.createGain()
      source.buffer = buffer
      source.playbackRate.value = options.playbackRate ?? 1
      gain.gain.value = options.volume ?? 1
      source.connect(gain)
      gain.connect(ctx.destination)

      source.onended = () => {
        sources.delete(source)
        if (!sources.size) setPlaying(false)
        options.onEnd?.()
      }

      source.start()
      sources.set(source, gain)
    } catch {
      // Web Audio can be unavailable or blocked by the browser.
      return
    }

    if (sources.size === 1) setPlaying(true)
    options.onPlay?.()
  }

  function setVolume(volume: number) {
    for (const gain of sources.values()) gain.gain.value = volume
  }

  return { preload, play, stop, setVolume }
}
