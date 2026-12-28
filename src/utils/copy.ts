import { play } from "@anaarsonist/ruido"

import type { Event } from "@/lib/events"
import { trackEvent } from "@/lib/events"
import { toast } from "@/components/ui/toast"

export async function copyWithFeedback(
  text: string,
  successMessage: string,
  event?: Event
) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    toast.add({ type: "error", title: "Failed to copy to clipboard" })
    play("error")
    return
  }

  toast.add({ type: "success", title: successMessage })
  play("success", { emphasis: "subtle" })
  if (event) trackEvent(event)
}
