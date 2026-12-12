import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import type { BuildInfo } from "@/lib/build-info"
import { getBuildInfo, getStack } from "@/lib/build-info"
import { cn } from "@/lib/utils"
import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

// Keep package.json out of client bundles that import @/config/site.
import packageJson from "../../package.json"
import registryStats from "../../registry-stats.json"
import { ChanhDaiSignature } from "./chanhdai-signature"

const INSPIRED_BY = [
  "Tailwind CSS",
  "shadcn/ui",
  "Vercel",
  "Apple",
  "Evil Charts",
  "Devouring Details",
  "Skiper UI",
  "Making Software",
  "shadcncraft",
]

const OPENPANEL_URL =
  "https://openpanel.dev?utm_source=chanhdai.com&utm_medium=referral&utm_campaign=footer"

// Show the production domain even in local and preview builds.
const SITE_TITLE = "chanhdai.com"

const SITE_SUBTITLE = packageJson.description

export function SiteFooterCad() {
  const xLink = SOCIAL.x
  const githubLink = SOCIAL.github
  const linkedinLink = SOCIAL.linkedin

  const build = getBuildInfo()
  const stack = getStack()

  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-x-line group-data-[layout=wide]/layout:container md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        <div className="relative">
          <div className="screen-line-bottom flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3 text-sm">
            <span className="font-medium">{SITE_TITLE}</span>
            <span className="text-muted-foreground">{SITE_SUBTITLE}</span>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-4">
            <Field label="Crafted by">
              <FooterLink href={xLink.href}>{xLink.handle}</FooterLink>
            </Field>

            <Field label="Build">
              <BuildValue build={build} />
            </Field>

            <Field label="Build date">
              <time dateTime={build.date}>{build.date}</time>
            </Field>

            <Field label="Registry">{registryStats.total} items</Field>

            <Field label="Deployed on">
              <span className="font-sans" aria-hidden>
                ▲
              </span>
              <span className="sr-only">Vercel</span>
            </Field>

            <Field label="Source code">
              <FooterLink href={SOURCE_CODE_GITHUB_URL}>GitHub</FooterLink>
            </Field>

            <Field label="License">
              <FooterLink href={LICENSE.url}>{LICENSE.name}</FooterLink>
            </Field>

            <Field label="Typeface">
              <FooterLink href="https://vercel.com/font">Geist</FooterLink>
            </Field>

            <Field className="col-span-2" label="Stack">
              <ul className="flex flex-col gap-1">
                {stack.map(({ name, version }) => (
                  <li key={name}>
                    {name}@{version}
                  </li>
                ))}
              </ul>
            </Field>

            <Field label="Analytics">
              <FooterLink href={OPENPANEL_URL}>OpenPanel</FooterLink>
            </Field>

            <Field label="For agents">
              <ul className="flex flex-col gap-1">
                <li>
                  <FooterLink href="/llms.txt">llms.txt</FooterLink>
                </li>
                <li>
                  <FooterLink href="/index.md">index.md</FooterLink>
                </li>
              </ul>
            </Field>

            <Field className="col-span-2" label="Inspired by">
              <ul className="-mx-4 grid grid-cols-2 gap-x-px gap-y-1">
                {INSPIRED_BY.map((name) => (
                  <li className="px-4" key={name}>
                    {name}
                  </li>
                ))}
              </ul>
            </Field>

            <Field label="Social">
              <ul className="flex flex-col gap-1">
                <li>
                  <FooterLink href={xLink.href}>X</FooterLink>
                </li>
                <li>
                  <FooterLink href={githubLink.href}>GitHub</FooterLink>
                </li>
                <li>
                  <FooterLink href={linkedinLink.href}>LinkedIn</FooterLink>
                </li>
              </ul>
            </Field>

            <Field label="Approved by">
              <div className="flex h-full flex-col justify-end gap-2">
                <ChanhDaiSignature className="w-36 max-w-full self-start text-blue-900 dark:text-foreground" />
                <span className="border-t border-line pt-2 font-sans text-sm/none font-medium tracking-wide uppercase">
                  {USER.displayName}
                </span>
              </div>
            </Field>
          </dl>
        </div>
      </div>

      <SiteFooterInteractiveLogotype />

      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}

function FooterLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a className="link-underline" href={href} target="_blank" rel="noopener">
      {children}
    </a>
  )
}

function BuildValue({ build }: { build: BuildInfo }) {
  if (!build.commitShortSha) {
    return <span className="text-muted-foreground">unavailable</span>
  }

  return (
    <>
      {build.commitUrl ? (
        <FooterLink href={build.commitUrl}>{build.commitShortSha}</FooterLink>
      ) : (
        build.commitShortSha
      )}

      {build.environment !== "production" && (
        <span className="text-muted-foreground">
          {" "}
          ({build.environment === "development" ? "local" : build.environment})
        </span>
      )}
    </>
  )
}

function Field({
  className,
  label,
  children,
}: {
  className?: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 bg-background px-4 py-3",
        className
      )}
    >
      <dt className="text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="flex-1 text-sm">{children}</dd>
    </div>
  )
}
