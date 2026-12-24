"use client"

import { useAtom } from "jotai"
import { atomWithStorage } from "jotai/utils"

// Hydrate with the server default, then apply the stored ARIA and focus state.
// The root layout's blocking script handles the visual state before first paint.
const sidebarOpenAtom = atomWithStorage("sidebarOpen", true)

export function useSidebarOpen() {
  const [isOpen, setIsOpen] = useAtom(sidebarOpenAtom)

  const toggleSidebar = () => {
    const nextOpen = !isOpen
    document.documentElement.dataset.sidebarOpen = String(nextOpen)
    setIsOpen(nextOpen)
  }

  return { isOpen, toggleSidebar }
}
