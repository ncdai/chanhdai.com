import { play } from "@anaarsonist/ruido"
import { afterEach, expect, it, vi } from "vitest"

import { trackEvent } from "@/lib/events"
import { toast } from "@/components/ui/toast"

import { copyWithFeedback } from "./copy"

vi.mock("@anaarsonist/ruido", () => ({ play: vi.fn() }))
vi.mock("@/components/ui/toast", () => ({ toast: { add: vi.fn() } }))
vi.mock("@/lib/events", () => ({ trackEvent: vi.fn() }))

afterEach(() => {
  vi.unstubAllGlobals()
})

it("never confirms or tracks a denied clipboard write", async () => {
  const writeText = vi.fn().mockRejectedValue(new Error("Denied"))
  vi.stubGlobal("navigator", { clipboard: { writeText } })

  await copyWithFeedback("hello", "Copied", { name: "copy_email" })

  expect(writeText).toHaveBeenCalledWith("hello")
  expect(play).toHaveBeenCalledExactlyOnceWith("error")
  expect(toast.add).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ type: "error" })
  )
  expect(trackEvent).not.toHaveBeenCalled()
})
