import type { Metadata } from "next"
import { CircleArrowDownIcon } from "lucide-react"

import { X_HANDLE } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { Button } from "@/components/ui/button"
import {
  PageHeading,
  PageHeadingDescription,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading"
import { GlyphInspector } from "@/features/font/components/glyph-inspector"
import { TypeTester } from "@/features/font/components/type-tester"
import { FONT, FONT_CHARACTERS, FONT_LANGUAGES } from "@/features/font/data"

const title = "Dai Viet – Handwritten font"
const description = `${FONT.name} is a casual, legible, slightly imperfect handwritten font. Free for personal and commercial use.`

const ogImage = {
  url: "https://assets.chanhdai.com/images/font.png",
  width: 1200,
  height: 630,
  alt: `${FONT.name} handwritten font showing “Nét chữ nết người.”`,
}

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/font",
  },
  openGraph: {
    url: "/font",
    type: "website",
    images: ogImage,
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [ogImage],
  },
}

export default function FontPage() {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Font",
            href: "/font",
          },
        ])}
      />

      <div className="min-h-svh **:[h2]:scroll-mt-[calc(var(--header-height)+(--spacing(8)))]">
        <PageHeading>
          <PageHeadingTagline>Font</PageHeadingTagline>
          <div className="flex items-center justify-between gap-4">
            <PageHeadingTitle className="font-handwritten text-6xl/[4rem] font-normal tracking-tighter">
              {FONT.name}
            </PageHeadingTitle>
            <Button
              className="mr-3.75 gap-2"
              size="sm"
              nativeButton={false}
              render={<a href="#get" />}
            >
              Get it
              <CircleArrowDownIcon />
            </Button>
          </div>
          <PageHeadingDescription>
            A casual, legible, slightly imperfect handwritten font. Free for
            personal and commercial use.
          </PageHeadingDescription>
        </PageHeading>

        <dl className="screen-line-bottom grid grid-cols-2 sm:grid-cols-4">
          <FontField label="Version">{FONT.version}</FontField>
          <FontField label="Style">Regular</FontField>
          <FontField label="Characters">{FONT_CHARACTERS.length}</FontField>
          <FontField label="Made with">
            <TextLink href={FONT.madeWith.url}>{FONT.madeWith.name}</TextLink>
          </FontField>
        </dl>

        <div className="stripe-divider" />

        <section
          className="screen-line-top screen-line-bottom"
          aria-labelledby="type-tester"
        >
          <SectionTitle id="type-tester">Type tester</SectionTitle>
          <TypeTester labelledBy="type-tester" />
        </section>

        <div className="stripe-divider" />

        <section
          className="screen-line-top screen-line-bottom"
          aria-labelledby="glyphs"
        >
          <SectionTitle id="glyphs">Glyphs</SectionTitle>
          <GlyphInspector labelledBy="glyphs" />
        </section>

        <div className="stripe-divider" />

        <section
          className="screen-line-top screen-line-bottom"
          aria-labelledby="get"
        >
          <SectionTitle id="get">Get the font</SectionTitle>
          <div className="flex flex-col items-start gap-3 p-4 pt-3">
            <p className="text-balance text-muted-foreground">
              Free for personal and commercial use under the{" "}
              <TextLink href={FONT.license.url}>{FONT.license.name}</TextLink>.
            </p>

            <Button
              className="gap-2"
              size="sm"
              nativeButton={false}
              render={<a href={FONT.downloadUrl} download />}
            >
              Download .zip
              <CircleArrowDownIcon />
            </Button>
          </div>
        </section>

        <div className="stripe-divider" />

        <section
          className="screen-line-top screen-line-bottom"
          aria-labelledby="faq"
        >
          <SectionTitle id="faq">Common questions</SectionTitle>
          <dl>
            <FaqItem question={`Can I use ${FONT.name} for commercial work?`}>
              <p>
                Yes. It’s licensed under the{" "}
                <TextLink href={FONT.license.url}>{FONT.license.name}</TextLink>
                , so you can use it in client work, products, logos, apps and
                print. You just can’t sell the font files on their own.
              </p>
            </FaqItem>
            <FaqItem question="What’s in the download?">
              <p>
                One zip with {FONT.name} in OTF and WOFF2, plus the license.
              </p>
            </FaqItem>
            <FaqItem question="Which languages does it support?">
              <p>{FONT_LANGUAGES.join(" • ")}</p>
            </FaqItem>
            <FaqItem question="How do I use it on a website?">
              <p>
                Put the WOFF2 file from the zip on your site, declare it with
                @font-face, then set font-family: &quot;{FONT.name}&quot;
                wherever you want it.
              </p>
            </FaqItem>
            <FaqItem question="Who made it?">
              <p>
                Me, Dai. It’s my own handwriting, drawn letter by letter in{" "}
                <TextLink href={FONT.madeWith.url}>
                  {FONT.madeWith.name}
                </TextLink>
                . {FONT.madeWith.name} doesn’t support Vietnamese yet, so I
                built a small tool to add the diacritics.
              </p>
            </FaqItem>
            <FaqItem question={`What does ${FONT.name} mean?`}>
              <p>Đại Viết is Vietnamese for “Đại writes”.</p>
            </FaqItem>
          </dl>
        </section>

        <div className="h-4" />
      </div>
    </>
  )
}

function SectionTitle(props: React.ComponentProps<"h2">) {
  return (
    <h2
      className="screen-line-bottom px-4 font-heading text-3xl font-medium tracking-tight text-balance"
      {...props}
    />
  )
}

function TextLink(props: React.ComponentProps<"a">) {
  return (
    <a
      className="text-foreground link-underline"
      target="_blank"
      rel="noopener"
      {...props}
    />
  )
}

function FaqItem({
  question,
  children,
}: {
  question: string
  children: React.ReactNode
}) {
  return (
    <div className="border-line p-4 not-last:border-b">
      <dt className="font-medium">{question}</dt>
      <dd className="mt-1 text-muted-foreground">{children}</dd>
    </div>
  )
}

function FontField({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1 border-line p-4 pt-3 not-last:border-r max-sm:nth-2:border-r-0 max-sm:nth-[-n+2]:border-b">
      <dt className="text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="font-handwritten text-lg/none tracking-tighter">
        {children}
      </dd>
    </div>
  )
}
