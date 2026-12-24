import type { Metadata } from "next"

import { X_HANDLE } from "@/config/site"
import type { Doc } from "@/features/doc/types/document"

export function getDocPageInfo({ slug, metadata }: Doc) {
  const { category, title, description, image, createdAt, updatedAt } = metadata
  if (category !== "components" && category !== "blog") {
    throw new Error(`Unknown doc category for "${slug}"`)
  }

  return {
    sectionPath: `/${category}`,
    path: `/${category}/${slug}`,
    title,
    description,
    image:
      image ||
      `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
    published: new Date(createdAt).toISOString(),
    modified: new Date(updatedAt).toISOString(),
  }
}

export function getDocMetadata(doc: Doc): Metadata {
  const { path, title, description, image, published, modified } =
    getDocPageInfo(doc)
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      type: "article",
      publishedTime: published,
      modifiedTime: modified,
      images: { url: image, width: 1200, height: 630, alt: title },
    },
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      creator: X_HANDLE,
      images: [image],
    },
  }
}
