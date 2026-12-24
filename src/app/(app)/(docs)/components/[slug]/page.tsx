import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTableOfContents } from "fumadocs-core/content/toc"

import { JsonLdScript } from "@/lib/json-ld"
import { Prose } from "@/components/ui/typography"
import { CarbonAds } from "@/components/carbon-ads"
import { MDX } from "@/components/mdx"
import { TOCInline } from "@/components/toc-inline"
import { DocFeedback } from "@/features/doc/components/doc-feedback"
import { DocHeader } from "@/features/doc/components/doc-header"
import {
  DocContentCol,
  DocRightCol,
  DocStickyMinimap,
} from "@/features/doc/components/doc-layout"
import { DocNeighbourNav } from "@/features/doc/components/doc-neighbour-nav"
import { LLMCopyButtonWithViewOptions } from "@/features/doc/components/doc-page-actions"
import { DocShareMenu } from "@/features/doc/components/doc-share-menu"
import { DocSponsorCallout } from "@/features/doc/components/doc-sponsor-callout"
import { DocSponsors } from "@/features/doc/components/doc-sponsors"
import { DocSponsorsRail } from "@/features/doc/components/doc-sponsors-rail"
import { DocToolbar } from "@/features/doc/components/doc-toolbar"
import {
  findNeighbour,
  getComponentDocs,
  getComponentDocsByTitle,
  getDocBySlug,
} from "@/features/doc/data/documents"
import { withLicenseSection } from "@/features/doc/lib/component-license"
import { getDocJsonLd } from "@/features/doc/lib/doc-json-ld"
import { getDocMetadata } from "@/features/doc/lib/doc-metadata"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

export async function generateStaticParams() {
  const docs = getComponentDocs()
  return docs.map((doc) => ({ slug: doc.slug }))
}

function getComponentDocOrNotFound(slug: string) {
  return getDocBySlug(slug, "components") ?? notFound()
}

export async function generateMetadata({
  params,
}: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params
  return getDocMetadata(getComponentDocOrNotFound(slug))
}

export default async function Page({
  params,
}: PageProps<"/components/[slug]">) {
  const { slug } = await params
  const doc = getComponentDocOrNotFound(slug)
  const content = withLicenseSection(doc.content)
  const toc = getTableOfContents(content)
  const { previous, next } = findNeighbour(getComponentDocsByTitle(), slug)
  const { page, breadcrumbs } = getDocJsonLd(doc)

  return (
    <>
      <DocContentCol>
        <JsonLdScript data={page} />
        <JsonLdScript data={breadcrumbs} />

        <DocHeader>
          <div className="screen-dashed-line-bottom after:opacity-80">
            <div className="screen-line-bottom h-px overflow-x-clip" />
          </div>

          <DocToolbar section="components" previous={previous} next={next}>
            <LLMCopyButtonWithViewOptions
              markdownUrl={`/components/${doc.slug}.md`}
              isComponent
            />

            <DocShareMenu
              title={doc.metadata.title}
              url={`/components/${doc.slug}`}
            />
          </DocToolbar>

          <div className="screen-dashed-line-top screen-dashed-line-bottom before:opacity-80 after:opacity-80">
            <div className="screen-line-top screen-line-bottom overflow-x-clip py-px">
              <div className="h-4" />
            </div>
          </div>

          <div className="screen-dashed-line-bottom after:opacity-80">
            <h1
              data-slot="doc-title"
              className="screen-line-bottom overflow-x-clip px-4 text-4xl font-medium tracking-tight text-balance"
            >
              {doc.metadata.title}
            </h1>
          </div>
        </DocHeader>

        <Prose className="px-(--page-padding) pt-8 [--page-padding:--spacing(4)]">
          <p className="text-muted-foreground">{doc.metadata.description}</p>

          {doc.metadata.ads !== false && (
            <CarbonAds className="not-prose my-[1.25em] flex justify-center" />
          )}

          <TOCInline className="lg:hidden" items={toc} />

          <div>
            <MDX code={content} />
          </div>

          <DocSponsorCallout className="mb-4" slug={doc.slug} />
        </Prose>

        <DocFeedback category="components" slug={doc.slug} />

        <DocSponsors />

        <DocNeighbourNav previous={previous} next={next} />

        <div className="screen-dashed-line-top before:opacity-80">
          <div className="screen-line-top h-4 overflow-x-clip" />
        </div>
      </DocContentCol>

      <DocRightCol className="flex flex-col pb-3.75">
        {/* Ends the Minimap's sticky range above the rail. */}
        <div className="flex-1">
          <DocStickyMinimap items={toc} />
        </div>

        <DocSponsorsRail />
      </DocRightCol>
    </>
  )
}
