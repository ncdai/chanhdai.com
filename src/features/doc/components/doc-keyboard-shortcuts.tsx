"use client"

import type { Route } from "next"
import { useRouter } from "next/navigation"
import { useHotkeys } from "react-hotkeys-hook"

import { trackEvent } from "@/lib/events"

export function DocKeyboardShortcuts({
  previous,
  next,
}: {
  previous: Route | null
  next: Route | null
}) {
  const router = useRouter()

  const navigate = (
    event: KeyboardEvent,
    href: Route | null,
    direction: "previous" | "next"
  ) => {
    // Demos, tab lists and horizontally scrollable code own their arrow keys.
    if (
      !href ||
      event.defaultPrevented ||
      (event.target instanceof Element &&
        event.target.closest(
          '[data-slot="component-viewer"], [role="tablist"], pre'
        ))
    ) {
      return
    }

    trackEvent({
      name: "keyboard_shortcut_navigate",
      properties: { path: href, keys: event.key, direction },
    })
    router.push(href)
  }

  useHotkeys("ArrowRight", (event) => {
    navigate(event, next, "next")
  })
  useHotkeys("ArrowLeft", (event) => {
    navigate(event, previous, "previous")
  })

  return null
}
