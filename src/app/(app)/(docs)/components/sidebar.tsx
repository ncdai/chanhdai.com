/**
 * This component is inspired by Devouring Details and Skiper UI.
 */

"use client"

import { memo, useCallback, useEffect, useRef } from "react"
import type { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { play } from "@anaarsonist/ruido"
import { motion } from "motion/react"
import { useHotkeys } from "react-hotkeys-hook"

import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useSidebarOpen } from "@/hooks/use-sidebar-open"
import { Button } from "@/components/ds/ui/button"
import { Kbd } from "@/components/ds/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ds/ui/tooltip"

import { SidebarIcon } from "./sidebar-icon"

export function Sidebar({ children }: { children: React.ReactNode }) {
  const { isOpen, toggleSidebar } = useSidebarOpen()

  // Matches `max-xl:hidden` below: a hidden sidebar must not react to the key.
  const isVisible = useMediaQuery("(min-width: 80rem)")

  const handleToggle = () => {
    play("toggle")
    toggleSidebar()
  }

  useHotkeys("s", handleToggle, { enabled: isVisible })

  return (
    <div
      className={cn(
        "[--sidebar-width:--spacing(60)]",
        "[--sidebar-top:calc(var(--header-height)+(--spacing(12)))]",
        "sticky top-(--sidebar-top) isolate flex flex-col max-xl:hidden"
      )}
    >
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              className={cn(
                "[--trigger-inset:--spacing(2.5)]",
                "absolute top-(--trigger-inset) left-(--trigger-inset) z-10 size-7 border-none",
                "in-data-[sidebar-open=false]:inset-ring-1 in-data-[sidebar-open=false]:inset-ring-border"
              )}
              variant="ghost"
              size="icon-sm"
              aria-label="Toggle sidebar"
              aria-expanded={isOpen}
              onClick={handleToggle}
            >
              <SidebarIcon />
            </Button>
          }
        />
        <TooltipContent className="pr-2 pl-3" side="right">
          <div className="flex items-center gap-3">
            Toggle Sidebar
            <Kbd>S</Kbd>
          </div>
        </TooltipContent>
      </Tooltip>

      {/*
        The visual open state is keyed off `data-sidebar-open` on <html>, set
        by a blocking script in the root layout, so the persisted state paints
        correctly before hydration.
      */}
      <div
        className={cn(
          "flex flex-col",
          "h-[calc(100svh-var(--sidebar-top)-(--spacing(4)))] w-(--sidebar-width)",
          "translate-x-0 in-data-[sidebar-open=false]:-translate-x-[calc(var(--sidebar-width))]",
          "transition-[translate] duration-350 ease-[cubic-bezier(0.24,0.88,0.28,0.92)]"
        )}
        tabIndex={isOpen ? 0 : -1}
        aria-hidden={!isOpen}
      >
        <div
          data-sidebar-scroll-area=""
          inert={!isOpen}
          className="no-scrollbar grow scroll-fade overflow-x-clip overflow-y-auto overscroll-contain pt-29 scroll-fade-t-25"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

type MenuItem<T extends string = string> = {
  title: string
  href: T
  isNew?: boolean
}

export function SidebarContent({ items }: { items: MenuItem<Route>[] }) {
  const pathname = usePathname()

  const contentRef = useRef<HTMLDivElement | null>(null)
  const pendingHref = useRef<Route | null>(null)
  const hasCentered = useRef(false)

  const handleItemNavigate = useCallback((href: Route) => {
    pendingHref.current = href
  }, [])

  useEffect(() => {
    // Motion attaches refs only on mount, so a ref moved between links would
    // keep pointing at the first active one.
    const item = contentRef.current?.querySelector('[aria-current="page"]')
    const scrollArea = item?.closest("[data-sidebar-scroll-area]")
    if (!item || !scrollArea) return

    let keepPosition = pendingHref.current === pathname
    pendingHref.current = null

    const revealItem = () => {
      const area = scrollArea.getBoundingClientRect()
      if (!area.height) return

      const link = item.getBoundingClientRect()
      // Keep the link under the pointer on navigation, but respect the fade on resize.
      const inset = keepPosition
        ? 0
        : parseFloat(getComputedStyle(scrollArea).paddingTop)
      keepPosition = false

      if (
        hasCentered.current &&
        link.top >= area.top + inset &&
        link.bottom <= area.bottom - inset
      ) {
        return
      }

      // scrollIntoView would also move the page.
      scrollArea.scrollTop +=
        link.top - area.top - (area.height - link.height) / 2
      hasCentered.current = true
    }

    // The sidebar may first become visible after crossing the xl breakpoint.
    const observer = new ResizeObserver(revealItem)
    observer.observe(scrollArea)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <div
      ref={contentRef}
      className="flex flex-col gap-2 py-5 pr-0.5 pl-3"
      style={
        {
          "--normal-line-width": `${lineVariants.normal.width}px`,
        } as React.CSSProperties
      }
    >
      {items.map((item, index) => (
        <SidebarMenuItem
          key={item.href}
          title={item.title}
          href={item.href}
          isNew={item.isNew}
          isActive={item.href === pathname}
          isLast={index === items.length - 1}
          onNavigate={handleItemNavigate}
        />
      ))}
    </div>
  )
}

const MotionLink = motion.create(Link)

const lineVariants = {
  normal: { width: 24 },
  active: { width: 40 },
  hover: { width: 40 },
}

const SidebarMenuItem = memo(function SidebarMenuItem({
  title,
  href,
  isNew = false,
  isActive = false,
  isLast = false,
  onNavigate,
}: MenuItem<Route> & {
  isActive?: boolean
  isLast?: boolean
  onNavigate: (href: Route) => void
}) {
  return (
    <>
      <MotionLink
        aria-current={isActive ? "page" : undefined}
        className="group relative flex h-px items-center gap-3 after:absolute after:top-1/2 after:left-0 after:size-full after:-translate-y-1/2 after:p-3.5"
        href={href}
        onNavigate={() => onNavigate(href)}
        // Avoid fetching every visible doc in the sidebar.
        prefetch={false}
        initial={false}
        animate={isActive ? "active" : "normal"}
        whileHover="hover"
      >
        <motion.span
          className="block h-px shrink-0 bg-foreground/20 transition-[background-color] ease-out group-hover:bg-foreground group-aria-[current=page]:bg-foreground"
          variants={lineVariants}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        />
        <span className="text-sm whitespace-nowrap text-muted-foreground transition-[color] ease-out group-hover:text-foreground group-aria-[current=page]:text-foreground">
          {title}
          {isNew && (
            <span className="ml-1.5 inline-block size-1.5 -translate-y-px rounded-full bg-info">
              <span className="sr-only"> (New)</span>
            </span>
          )}
        </span>
      </MotionLink>

      {!isLast && (
        <>
          <span className="block h-px w-(--normal-line-width) bg-foreground/20" />
          <span className="block h-px w-(--normal-line-width) bg-foreground/20" />
        </>
      )}
    </>
  )
})
