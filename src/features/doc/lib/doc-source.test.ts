import { describe, expect, it } from "vitest"

import { getDocSource } from "./doc-source"

describe("getDocSource", () => {
  it("keeps the example's default export and rewrites registry imports", async () => {
    const source = await getDocSource({ name: "elastic-slider-demo" })

    expect(source.language).toBe("tsx")
    expect(source.target).toBe("components/elastic-slider-demo.tsx")
    expect(source.code).toContain("export default function ElasticSliderDemo")
    expect(source.code).toContain('from "@/components/elastic-slider"')
  })

  it("reads the same code by registry name and explicit path", async () => {
    const { code, language } = await getDocSource({
      name: "github-contributions",
    })
    const direct = await getDocSource({
      src: "src/registry/components/github-contributions/github-contributions.tsx",
    })

    expect(direct).toMatchObject({ code, language })
  })

  it("reports the missing registry name", async () => {
    await expect(getDocSource({ name: "missing-example" })).rejects.toThrow(
      "missing-example"
    )
  })
})
