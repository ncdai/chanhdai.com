import { describe, expect, it } from "vitest"

import {
  findNeighbour,
  getComponentDocs,
  getComponentDocsByTitle,
  getDocBySlug,
} from "@/features/doc/data/documents"

const docs = [{ slug: "a" }, { slug: "b" }, { slug: "c" }]

describe("findNeighbour", () => {
  it("returns previous and next for a middle item", () => {
    const result = findNeighbour(docs, "b")
    expect(result.previous?.slug).toBe("a")
    expect(result.next?.slug).toBe("c")
  })

  it("returns null previous and a next for the first item", () => {
    const result = findNeighbour(docs, "a")
    expect(result.previous).toBeNull()
    expect(result.next?.slug).toBe("b")
  })

  it("returns a previous and null next for the last item", () => {
    const result = findNeighbour(docs, "c")
    expect(result.previous?.slug).toBe("b")
    expect(result.next).toBeNull()
  })

  it("returns both null for a single-element list", () => {
    const single = [{ slug: "only" }]
    const result = findNeighbour(single, "only")
    expect(result.previous).toBeNull()
    expect(result.next).toBeNull()
  })

  it("returns both null when the slug is missing", () => {
    const result = findNeighbour(docs, "missing")
    expect(result.previous).toBeNull()
    expect(result.next).toBeNull()
  })
})

describe("doc navigation", () => {
  it("looks up a slug within the requested category", () => {
    expect(getDocBySlug("haptic", "components")?.slug).toBe("haptic")
    expect(getDocBySlug("haptic", "blog")).toBeUndefined()
    expect(getDocBySlug("awesome-terminal", "components")).toBeUndefined()
  })

  it("orders every component by title without changing the feed order", () => {
    const feed = getComponentDocs()
    const titles = feed.map((doc) => doc.metadata.title)
    const navigation = getComponentDocsByTitle()
    const collator = new Intl.Collator("en", { sensitivity: "base" })

    expect(navigation.map((doc) => doc.metadata.title)).toEqual(
      titles.toSorted(collator.compare)
    )
    expect(getComponentDocs().map((doc) => doc.metadata.title)).toEqual(titles)
  })
})
