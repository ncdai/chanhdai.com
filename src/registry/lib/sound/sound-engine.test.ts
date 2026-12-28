import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { createSoundPlayer } from "./sound-engine"

const start = vi.fn()
const stop = vi.fn()
const decode = vi.fn()

class MockAudioContext {
  state = "running"
  decodeAudioData = decode

  createBufferSource() {
    return { playbackRate: {}, connect: vi.fn(), start, stop }
  }

  createGain() {
    return { gain: {}, connect: vi.fn() }
  }
}

beforeEach(() => {
  vi.stubGlobal("AudioContext", MockAudioContext)
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("audio"))
  )
  decode.mockResolvedValue({})
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

it("cancels stopped and superseded plays without cancelling the shared load", async () => {
  const first = createSoundPlayer("/shared.mp3", vi.fn())
  const second = createSoundPlayer("/shared.mp3", vi.fn())
  const stale = vi.fn()

  const stopped = first.play({ onPlay: stale })
  const superseded = second.play({ onPlay: stale })
  first.stop()
  const latest = second.play({ interrupt: true })
  await Promise.all([stopped, superseded, latest])

  expect(fetch).toHaveBeenCalledTimes(1)
  expect(stale).not.toHaveBeenCalled()
  expect(start).toHaveBeenCalledTimes(1)
})

it("skips a time-sensitive play while decoding, then plays on the next click", async () => {
  const player = createSoundPlayer("/pen.mp3", vi.fn())
  const loading = player.preload()
  const click = { onlyIfReady: true }

  await player.play(click)
  await loading
  expect(start).not.toHaveBeenCalled()

  await player.play(click)
  expect(start).toHaveBeenCalledTimes(1)
})

it("stops every overlapping source when muted", async () => {
  const setPlaying = vi.fn()
  const player = createSoundPlayer("/overlap.mp3", setPlaying)
  await player.play()
  await player.play()
  player.stop()

  expect(stop).toHaveBeenCalledTimes(2)
  expect(setPlaying).toHaveBeenLastCalledWith(false)
})

it("recovers from failed preload and decode without playing a stale request", async () => {
  const player = createSoundPlayer("/retry.mp3", vi.fn())
  vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 404 }))
  decode.mockRejectedValueOnce(new Error("Invalid audio"))

  await player.preload()
  await player.play()
  expect(start).not.toHaveBeenCalled()

  await player.play()
  expect(start).toHaveBeenCalledTimes(1)
})
