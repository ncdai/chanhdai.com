import type { Metadata } from "next"

import { cn } from "@/lib/utils"
import { Index } from "@/registry/__index__"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return Object.values(Index)
    .filter((item) => item.type === "registry:example")
    .map((item) => ({ name: item.name as string }))
}

export async function generateMetadata({
  params,
}: PageProps<"/preview/components/[name]">): Promise<Metadata> {
  const { name } = await params

  return {
    title: name,
    robots: {
      index: false,
      follow: false,
    },
  }
}

/**
 * Component demos skip the theme catalogue that `/preview/[name]` embeds for
 * blocks, which would add about 290 KB of HTML to every iframe in the docs.
 */
export default async function ComponentPreviewPage({
  params,
}: PageProps<"/preview/components/[name]">) {
  const { name } = await params
  const { component: Component, meta } = Index[name]

  return (
    <div
      className={cn(
        "style-preview",
        meta?.previewClassName ??
          "grid min-h-svh grid-cols-1 place-items-center-safe content-center-safe"
      )}
    >
      <Component />
    </div>
  )
}
