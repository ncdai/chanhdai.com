"use client"

import { play } from "@anaarsonist/ruido"
import { DownloadIcon, SquareDashedIcon, TypeIcon } from "lucide-react"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { toast } from "@/components/ui/toast"

export type BrandAssetsMenuProps = {
  logomark: React.ReactElement
  logomarkSVG: string
  logotypeSVG: string
  brandGuidelinesURL: string
  brandAssetsURL: string
  children: React.ReactElement
}

export function BrandAssetsMenu({
  logomark,
  logomarkSVG,
  logotypeSVG,
  brandGuidelinesURL,
  brandAssetsURL,
  children,
}: BrandAssetsMenuProps) {
  return (
    <ContextMenu>
      <ContextMenuTrigger render={children} />

      <ContextMenuContent className="w-fit">
        <ContextMenuItem
          onClick={() => {
            void copySVG(logomarkSVG, "Logomark as SVG copied")
          }}
        >
          {logomark}
          Copy Logomark as SVG
        </ContextMenuItem>

        <ContextMenuItem
          onClick={() => {
            void copySVG(logotypeSVG, "Logotype as SVG copied")
          }}
        >
          <TypeIcon />
          Copy Logotype as SVG
        </ContextMenuItem>

        <ContextMenuSeparator />

        <ContextMenuItem
          render={
            <a
              href={brandGuidelinesURL}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <SquareDashedIcon />
          Brand Guidelines
        </ContextMenuItem>

        <ContextMenuItem
          render={
            <a
              href={brandAssetsURL}
              target="_blank"
              rel="noopener noreferrer"
              download
            />
          }
        >
          <DownloadIcon />
          Download Brand Assets
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

async function copySVG(svg: string, successMessage: string) {
  try {
    await navigator.clipboard.writeText(svg)
  } catch {
    toast.add({ type: "error", title: "Failed to copy SVG" })
    play("error")
    return
  }

  toast.add({ type: "success", title: successMessage })
  play("success", { emphasis: "subtle" })
}
