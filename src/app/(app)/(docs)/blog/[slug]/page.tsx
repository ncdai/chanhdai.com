import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTableOfContents } from "fumadocs-core/content/toc"

import { JsonLdScript } from "@/lib/json-ld"
import { Prose } from "@/components/ui/typography"
import { CarbonAds } from "@/components/carbon-ads"
import { MDX } from "@/components/mdx"
import { TOCInline } from "@/components/toc-inline"
import { DocHeader } from "@/features/doc/components/doc-header"
import {
  DocContainer,
  DocContentCol,
  DocGrid,
  DocLeftCol,
  DocRightCol,
  DocStickyMinimap,
} from "@/features/doc/components/doc-layout"
import { LLMCopyButtonWithViewOptions } from "@/features/doc/components/doc-page-actions"
import { DocShareMenu } from "@/features/doc/components/doc-share-menu"
import { DocToolbar } from "@/features/doc/components/doc-toolbar"
import {
  findNeighbour,
  getBlogPosts,
  getDocBySlug,
} from "@/features/doc/data/documents"
import { getDocJsonLd } from "@/features/doc/lib/doc-json-ld"
import { getDocMetadata } from "@/features/doc/lib/doc-metadata"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

export async function generateStaticParams() {
  const docs = getBlogPosts()
  return docs.map((doc) => ({ slug: doc.slug }))
}

function getBlogPostOrNotFound(slug: string) {
  return getDocBySlug(slug, "blog") ?? notFound()
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params
  return getDocMetadata(getBlogPostOrNotFound(slug))
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params
  const doc = getBlogPostOrNotFound(slug)

  const toc = getTableOfContents(doc.content)
  const { previous, next } = findNeighbour(getBlogPosts(), slug)
  const { page, breadcrumbs } = getDocJsonLd(doc)

  return (
    <>
      <JsonLdScript data={page} />
      <JsonLdScript data={breadcrumbs} />

      <DocContainer>
        <DocHeader>
          <div className="screen-line-bottom h-px" />

          <DocToolbar section="blog" previous={previous} next={next}>
            <LLMCopyButtonWithViewOptions
              markdownUrl={`/blog/${doc.slug}.md`}
            />

            <DocShareMenu
              title={doc.metadata.title}
              url={`/blog/${doc.slug}`}
            />
          </DocToolbar>

          <div className="screen-line-top screen-line-bottom py-px">
            <div className="h-4" />
          </div>

          <h1
            data-slot="doc-title"
            className="screen-line-bottom px-4 text-3xl font-medium tracking-tight text-balance md:max-w-2xl"
          >
            {doc.metadata.title}
          </h1>
        </DocHeader>
      </DocContainer>

      <DocGrid>
        <DocLeftCol />

        <DocContentCol>
          <Prose className="px-(--page-padding) pt-[1.25em] [--page-padding:--spacing(4)]">
            <p className="text-muted-foreground">{doc.metadata.description}</p>

            {doc.metadata.ads !== false && (
              <CarbonAds className="not-prose my-[1.25em] flex justify-center" />
            )}

            <TOCInline className="lg:hidden" items={toc} />

            <div>
              <MDX code={doc.content} />
            </div>
          </Prose>

          <div className="screen-line-top h-4" />
        </DocContentCol>

        <DocRightCol>
          <DocStickyMinimap items={toc} />
        </DocRightCol>
      </DocGrid>
    </>
  )
}
