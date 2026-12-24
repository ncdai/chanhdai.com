import fs from "node:fs/promises"
import path from "node:path"
import type { RegistryItem } from "shadcn/schema"

import { fixImport, getFileTarget } from "@/lib/registry"
import { Index } from "@/registry/__index__"

export type DocSourceReference =
  | { name: string; src?: never }
  | { src: string; name?: never }

export async function getDocSource({ name, src }: DocSourceReference) {
  const item: RegistryItem | undefined = name ? Index[name] : undefined
  const file = item?.files?.[0]
  const filePath = src ?? file?.path

  if (!filePath) {
    throw new Error(`Cannot resolve doc source for "${name ?? ""}"`)
  }

  // Docs preserve the example's exports, including in the Markdown download.
  const source = await fs.readFile(
    path.join(/*turbopackIgnore: true*/ process.cwd(), filePath),
    "utf8"
  )

  return {
    code: fixImport(source),
    language: path.extname(filePath).slice(1),
    target: file ? getFileTarget(file) : undefined,
  }
}
