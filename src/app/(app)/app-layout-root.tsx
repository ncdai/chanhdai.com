"use client"

import { useSelectedLayoutSegment } from "next/navigation"

// Not `:has()` on this root: it makes Chrome restyle the whole page on every DOM change
export function AppLayoutRoot({ children }: { children: React.ReactNode }) {
  const segment = useSelectedLayoutSegment()

  return (
    <div
      data-layout={segment === "(wide)" ? "wide" : undefined}
      className="group/layout relative isolate"
    >
      {children}
    </div>
  )
}
