import { remark } from "remark"
import remarkMdx from "remark-mdx"
import { describe, expect, it, vi } from "vitest"

import { remarkComponent } from "@/lib/remark-component"

vi.mock("@/features/doc/lib/doc-dependencies", () => ({
  getDocDependencyLines: (name: string) =>
    name === "alpha"
      ? ["Dependencies: motion", "Registry dependencies: button"]
      : [],
}))

async function processMdx(value: string) {
  const processor = remark().use(remarkMdx).use(remarkComponent)
  return String(await processor.process({ value }))
}

describe("remarkComponent DocDependencies", () => {
  it("removes an empty tag without skipping its sibling", async () => {
    const output = await processMdx(
      '<DocDependencies name="none" />\n\n<DocDependencies name="alpha" />\n'
    )

    expect(output).toBe(
      "Dependencies: motion\n\nRegistry dependencies: button\n"
    )
  })
})

describe("remarkComponent sources", () => {
  it("preserves source order across dependency replacements and preview types", async () => {
    const output = await processMdx(
      [
        '<ComponentPreview name="elastic-slider-demo" />',
        "<CarbonAdsMobile />",
        '<DocDependencies name="alpha" />',
        '<ComponentSource src="src/registry/lib/utils.ts" title="lib/utils.ts" />',
        '<DocDependencies name="none" />',
        '<ComponentPreviewIframe name="elastic-slider-demo" />',
      ].join("\n\n")
    )

    const blocks = output.split("Dependencies: motion")
    expect(blocks).toHaveLength(2)
    expect(blocks[0]).toContain("export default function ElasticSliderDemo")
    expect(blocks[1]).toContain('ts title="lib/utils.ts"')
    expect(blocks[1]).toContain("export default function ElasticSliderDemo")
    expect(output).not.toContain("@/registry/")
    expect(output).not.toContain("<CarbonAdsMobile")
    expect(output).not.toContain("<Component")
  })

  it("fails when a preview has no name", async () => {
    await expect(processMdx("<ComponentPreview />")).rejects.toThrow(
      "ComponentPreview"
    )
  })
})
