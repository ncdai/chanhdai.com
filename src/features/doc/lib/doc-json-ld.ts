import type { BlogPosting, SoftwareSourceCode, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { LICENSE, SITE_INFO, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import { jsonLdBreadcrumbList } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import type { Doc } from "@/features/doc/types/document"

import { getDocPageInfo } from "./doc-metadata"

export function getDocJsonLd(doc: Doc) {
  const { sectionPath, path, title, description, image, published, modified } =
    getDocPageInfo(doc)
  const isComponent = doc.metadata.category === "components"
  const section = isComponent ? "Components" : "Blog"
  const sectionUrl = absoluteUrl(sectionPath)
  const url = absoluteUrl(path)

  const common = {
    "@context": "https://schema.org",
    "@id": url,
    url,
    description,
    image: new URL(image, SITE_INFO.url).href,
    datePublished: published,
    dateModified: modified,
    author: { "@id": JSON_LD_ID.person },
  } as const

  const page: WithContext<SoftwareSourceCode> | WithContext<BlogPosting> =
    isComponent
      ? {
          ...common,
          "@type": "SoftwareSourceCode",
          name: title,
          codeRepository: SOURCE_CODE_GITHUB_URL,
          programmingLanguage: [
            { "@type": "ComputerLanguage", name: "TypeScript" },
          ],
          runtimePlatform: "React 19",
          codeSampleType: "full (compile ready) solution",
          keywords: ["react", "shadcn", "component"],
          license: LICENSE.url,
          isPartOf: {
            "@type": "CollectionPage",
            "@id": sectionUrl,
            name: section,
            url: sectionUrl,
          },
        }
      : {
          ...common,
          "@type": "BlogPosting",
          headline: title,
          mainEntityOfPage: url,
          isPartOf: {
            "@type": "Blog",
            "@id": sectionUrl,
            name: section,
            url: sectionUrl,
          },
        }

  const breadcrumbs = jsonLdBreadcrumbList([
    { name: "Home", href: "/" },
    { name: section, href: sectionPath },
    { name: title, href: path },
  ])

  return { page, breadcrumbs }
}
