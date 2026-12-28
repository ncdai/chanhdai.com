"use client"

import Link from "next/link"
import { copyWithFeedback } from "@/utils/copy"
import { ArrowUpRight, Download, SquareDashed, Type } from "lucide-react"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ds/ui/context-menu"

import { ChanhDaiMark, getMarkSVG } from "./chanhdai-mark"
import { getWordmarkSVG } from "./chanhdai-wordmark"

export function BrandContextMenu({ children }: { children: React.ReactNode }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger>{children}</ContextMenuTrigger>

      <ContextMenuContent className="w-fit">
        <ContextMenuItem render={<a href="/" target="_blank" />}>
          <ArrowUpRight />
          Open Link in New Tab
        </ContextMenuItem>

        <ContextMenuSeparator />

        <ContextMenuItem
          onClick={() => {
            void copyWithFeedback(getMarkSVG(), "Mark as SVG copied")
          }}
        >
          <ChanhDaiMark />
          Copy Mark as SVG
        </ContextMenuItem>

        <ContextMenuItem
          onClick={() => {
            void copyWithFeedback(getWordmarkSVG(), "Logotype as SVG copied")
          }}
        >
          <Type />
          Copy Logotype as SVG
        </ContextMenuItem>

        <ContextMenuSeparator />

        <ContextMenuItem render={<Link href="/blog/chanhdai-brand" />}>
          <SquareDashed />
          Brand Guidelines
        </ContextMenuItem>

        <ContextMenuItem
          render={
            <a href="https://assets.chanhdai.com/chanhdai-brand.zip" download />
          }
        >
          <Download />
          Download Brand Assets
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export default BrandContextMenu
