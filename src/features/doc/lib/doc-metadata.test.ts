import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { JSON_LD_ID } from "@/config/json-ld"
import { LICENSE, SITE_INFO, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import type { Doc } from "@/features/doc/types/document"

import { getDocJsonLd } from "./doc-json-ld"
import { getDocMetadata } from "./doc-metadata"

const component: Doc = {
  slug: "demo",
  content: "",
  metadata: {
    category: "components",
    title: "Drag & drop",
    description: "Move a card #1",
    createdAt: "2026-01-01",
    updatedAt: "2026-02-01",
  },
}

describe("doc metadata and structured data", () => {
  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", SITE_INFO.url)
  })
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it("uses the same canonical path, encoded fallback image and dates for component docs", () => {
    const metadata = getDocMetadata(component)
    const { page, breadcrumbs } = getDocJsonLd(component)
    const image =
      "/og/simple?title=Drag%20%26%20drop&description=Move%20a%20card%20%231"
    const url = `${SITE_INFO.url}/components/demo`

    expect(metadata.alternates?.canonical).toBe("/components/demo")
    expect(metadata.openGraph).toMatchObject({
      url: "/components/demo",
      images: { url: image, alt: component.metadata.title },
      publishedTime: "2026-01-01T00:00:00.000Z",
      modifiedTime: "2026-02-01T00:00:00.000Z",
    })
    expect(metadata.twitter?.images).toEqual([image])
    expect(page).toMatchObject({
      "@type": "SoftwareSourceCode",
      "@id": url,
      url,
      name: component.metadata.title,
      image: SITE_INFO.url + image,
      datePublished: "2026-01-01T00:00:00.000Z",
      dateModified: "2026-02-01T00:00:00.000Z",
      author: { "@id": JSON_LD_ID.person },
      license: LICENSE.url,
      codeRepository: SOURCE_CODE_GITHUB_URL,
      isPartOf: { "@type": "CollectionPage", name: "Components" },
    })
    expect(breadcrumbs.itemListElement).toMatchObject([
      { position: 1, item: SITE_INFO.url + "/" },
      { position: 2, item: SITE_INFO.url + "/components" },
      { position: 3, item: url },
    ])
  })

  it("uses blog schema and resolves a local image for structured data", () => {
    const blog = {
      ...component,
      metadata: {
        ...component.metadata,
        category: "blog",
        image: "/cover.png",
      },
    }
    const { page, breadcrumbs } = getDocJsonLd(blog)
    expect(page).toMatchObject({
      "@type": "BlogPosting",
      headline: blog.metadata.title,
      mainEntityOfPage: SITE_INFO.url + "/blog/demo",
      image: SITE_INFO.url + "/cover.png",
      isPartOf: { "@type": "Blog", name: "Blog" },
    })
    expect(breadcrumbs.itemListElement).toMatchObject([
      { name: "Home" },
      { name: "Blog" },
      { name: blog.metadata.title, item: SITE_INFO.url + "/blog/demo" },
    ])
  })
})
