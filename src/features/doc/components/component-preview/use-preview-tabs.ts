import { useState } from "react"
import { play } from "@anaarsonist/ruido"

export function usePreviewTabs() {
  const [view, setView] = useState("preview")
  const [revision, setRevision] = useState(0)

  function selectView(value: string) {
    play("select")
    setView(value)
  }

  // Refreshing and resizing also show the preview, without a tab selection sound.
  function showPreview() {
    setView("preview")
  }

  function refresh() {
    showPreview()
    setRevision((value) => value + 1)
  }

  return { view, revision, selectView, showPreview, refresh }
}
