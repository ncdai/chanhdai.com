import { expect, it } from "vitest"

import { highlightCode } from "./highlight-code"

it("keeps the scroll region label specific to each use of the same source", async () => {
  const code = "export const value = 1"
  for (const regionLabel of ["first.ts", "second.ts"]) {
    const html = await highlightCode(code, "ts", { regionLabel })
    expect(html).toContain('tabindex="0"')
    expect(html).toContain('role="region"')
    expect(html).toContain(`aria-label="${regionLabel}"`)
  }

  expect(await highlightCode(code, "ts")).not.toContain('role="region"')
})
