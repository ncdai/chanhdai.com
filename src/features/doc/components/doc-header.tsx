"use client"

import { useLayoutEffect, useRef } from "react"

export function DocHeader({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const header = ref.current
    if (!header) return

    // The minimap popup renders in a portal outside the docs layout.
    const root = document.documentElement
    const measure = () => {
      const bottom = header.getBoundingClientRect().bottom + window.scrollY
      root.style.setProperty("--doc-cols-top", `${bottom}px`)
    }

    measure()
    root.setAttribute("data-doc-cols-ready", "")

    const observer = new ResizeObserver(measure)
    observer.observe(header)

    return () => {
      observer.disconnect()
      root.style.removeProperty("--doc-cols-top")
      root.removeAttribute("data-doc-cols-ready")
    }
  }, [])

  return <header ref={ref}>{children}</header>
}
