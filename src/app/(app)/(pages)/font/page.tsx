import type { Metadata } from "next"
import { DownloadCircle01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { X_HANDLE } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Message, MessageContent } from "@/components/ui/message"
import {
  PageHeading,
  PageHeadingDescription,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading"
import { FontLanguages } from "@/features/font/components/font-languages"
import { GlyphInspector } from "@/features/font/components/glyph-inspector"
import { TypeTester } from "@/features/font/components/type-tester"
import { WebfontPrompt } from "@/features/font/components/webfont-prompt"
import { FONT, FONT_CHARACTERS } from "@/features/font/data"

const title = `${FONT.name} – Handwritten font`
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
              className="mr-3.75 gap-2 border-none"
              size="sm"
              nativeButton={false}
              render={<a href="#get" />}
            >
              Get it
              <HugeiconsIcon icon={DownloadCircle01Icon} strokeWidth={1.75} />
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

        <Section id="type-tester" title="Type tester">
          <TypeTester labelledBy="type-tester" />
        </Section>

        <div className="stripe-divider" />

        <Section id="glyphs" title="Glyphs">
          <GlyphInspector labelledBy="glyphs" />
        </Section>

        <div className="stripe-divider" />

        <Section id="get" title="Get the font">
          <div className="flex flex-col items-start gap-4 p-4">
            <p>
              Free for personal and commercial use under the{" "}
              <TextLink href={FONT.license.url}>{FONT.license.name}</TextLink>.
            </p>
            <Button
              className="gap-2 border-none"
              size="sm"
              nativeButton={false}
              render={<a href={FONT.downloadUrl} download />}
            >
              Download font
              <HugeiconsIcon icon={DownloadCircle01Icon} strokeWidth={1.75} />
            </Button>
            <p className="text-sm text-muted-foreground">
              Includes OTF for desktop, WOFF2 for web, and the license.
            </p>
          </div>

          <WebfontPrompt />
        </Section>

        <div className="stripe-divider" />

        <Section id="faq" title="Common questions">
          <dl className="flex flex-col gap-6 p-4">
            <FaqItem question={`Can I use ${FONT.name} for commercial work?`}>
              <FaqReply>
                Yes. It’s licensed under the{" "}
                <TextLink href={FONT.license.url}>{FONT.license.name}</TextLink>
                , so you can use it in client work, products, logos, apps and
                print.
              </FaqReply>
              <FaqReply>
                You just can’t sell the font files on their own.
              </FaqReply>
            </FaqItem>
            <FaqItem question="Which languages does it support?">
              <FaqReply>
                <FontLanguages />
              </FaqReply>
            </FaqItem>
            <FaqItem question="Who made it?">
              <FaqReply>
                Me, Dai. It’s my own handwriting, drawn letter by letter in{" "}
                <TextLink href={FONT.madeWith.url}>
                  {FONT.madeWith.name}
                </TextLink>
                .
              </FaqReply>
              <FaqReply>
                {FONT.madeWith.name} doesn’t support Vietnamese yet, so I built
                a small tool to add the diacritics.
              </FaqReply>
            </FaqItem>
            <FaqItem question={`What does ${FONT.name} mean?`}>
              <FaqReply>Đại Viết is Vietnamese for “Đại writes”.</FaqReply>
            </FaqItem>
          </dl>
        </Section>

        <div className="h-4" />
      </div>
    </>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section
      className="screen-line-top screen-line-bottom"
      aria-labelledby={id}
    >
      <h2
        id={id}
        className="screen-line-bottom -translate-x-px px-4 font-heading text-3xl font-medium tracking-tight text-balance"
      >
        {title}
      </h2>
      {children}
    </section>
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
    <div className="flex flex-col gap-2">
      <dt>
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>{question}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </dt>
      <dd>
        <Message>
          <MessageContent>
            <BubbleGroup>{children}</BubbleGroup>
          </MessageContent>
        </Message>
      </dd>
    </div>
  )
}

function FaqReply({ children }: { children: React.ReactNode }) {
  return (
    <Bubble variant="outline">
      <BubbleContent>{children}</BubbleContent>
    </Bubble>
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
      <dd className="font-mono text-sm/none">{children}</dd>
    </div>
  )
}
