import {
  ChampionIcon,
  CheckmarkBadge02Icon,
  CopyrightIcon,
  PaperclipIcon,
  Stamp01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { format } from "date-fns"
import { ArrowUpRightIcon } from "lucide-react"

import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { IconTile } from "@/components/ui/icon-tile"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Collapsible,
  CollapsibleChevronsUpDownIcon,
} from "@/components/collapsible-animated"
import {
  AccentureIcon,
  AnimationsDevIcon,
  CourseraIcon,
  GoogleIcon,
  MetaIcon,
  MicrosoftIcon,
  VercelIcon,
} from "@/components/icons"
import { Markdown } from "@/components/markdown"
import type {
  AwardRecognition,
  CredentialRecognition,
  RecognitionEntry,
  RecognitionKind,
} from "@/features/portfolio/types/recognition"

const KIND_LABELS: Record<RecognitionKind, string> = {
  award: "Award",
  certificate: "Certificate",
  trademark: "Trademark",
  copyright: "Copyright",
}

// A closed map, so the bundle only keeps icons that can appear.
const ISSUER_ICONS: Record<string, React.ReactNode> = {
  accenture: <AccentureIcon />,
  animationsdev: <AnimationsDevIcon />,
  copyright: <HugeiconsIcon icon={CopyrightIcon} />,
  coursera: <CourseraIcon />,
  google: <GoogleIcon />,
  meta: <MetaIcon />,
  microsoft: <MicrosoftIcon />,
  trademark: <HugeiconsIcon icon={Stamp01Icon} />,
  vercel: <VercelIcon />,
}

export function RecognitionItem({ entry }: { entry: RecognitionEntry }) {
  return entry.kind === "award" ? (
    <AwardRow entry={entry} />
  ) : (
    <CredentialRow entry={entry} />
  )
}

function AwardRow({ entry }: { entry: AwardRecognition }) {
  const { award, date } = entry
  const canExpand = !!award.description

  return (
    <Collapsible>
      {/* Only the title is the trigger (accordion pattern); its overlay keeps
          the whole row clickable, while the paperclip link sits above it. */}
      <div className="relative flex items-center hover:bg-accent-muted">
        <IconTile className="mx-4">
          {award.icon ?? (
            <HugeiconsIcon icon={ChampionIcon} strokeWidth={1.75} />
          )}
        </IconTile>

        <div className="flex flex-1 items-center gap-2 border-l border-dashed border-line p-4">
          <div className="flex-1">
            <h3 className="mb-1 leading-snug font-medium text-balance">
              {canExpand ? (
                <CollapsibleTrigger className="text-left">
                  <span className="absolute inset-0" aria-hidden />
                  {award.title}
                </CollapsibleTrigger>
              ) : (
                award.title
              )}
            </h3>

            <dl className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
              <KindTerm kind="award" />

              <MetaSeparator />

              <div>
                <dt className="sr-only">Prize</dt>
                <dd>{award.prize}</dd>
              </div>

              <MetaSeparator />

              <DateTerm label="Awarded in" date={date} />

              <MetaSeparator />

              <div>
                <dt className="sr-only">Received in Grade</dt>
                <dd>{award.grade}</dd>
              </div>
            </dl>
          </div>

          {award.referenceLink && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    className="relative flex size-6 shrink-0 items-center justify-center text-muted-foreground after:absolute after:-inset-2 hover:text-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
                    href={award.referenceLink}
                    target="_blank"
                    rel="noopener"
                    aria-label="Open reference attachment"
                  >
                    <HugeiconsIcon icon={PaperclipIcon} strokeWidth={1.75} />
                  </a>
                }
              />
              <TooltipContent>
                <p>Open reference attachment</p>
              </TooltipContent>
            </Tooltip>
          )}

          {canExpand && (
            <div className="shrink-0 text-muted-foreground [&_svg]:size-4">
              <CollapsibleChevronsUpDownIcon
                duration={0.15}
                strokeWidth={1.75}
              />
            </div>
          )}
        </div>
      </div>

      {canExpand && (
        <CollapsibleContent className="overflow-hidden">
          <div className="typeset typeset-description border-t border-line p-4">
            <Markdown>{award.description}</Markdown>
          </div>
        </CollapsibleContent>
      )}
    </Collapsible>
  )
}

function CredentialRow({ entry }: { entry: CredentialRecognition }) {
  const { kind, credential, date } = entry

  return (
    <div className="relative flex items-center pr-4 hover:bg-accent-muted">
      <IconTile className="mx-4">
        {(credential.issuerIconName
          ? ISSUER_ICONS[credential.issuerIconName]
          : null) ?? (
          <HugeiconsIcon icon={CheckmarkBadge02Icon} strokeWidth={1.75} />
        )}
      </IconTile>

      <div className="flex-1 space-y-1 border-l border-dashed border-line p-4">
        <h3 className="leading-snug font-medium text-balance">
          <a href={credential.credentialURL} target="_blank" rel="noopener">
            <span className="absolute inset-0" aria-hidden />
            {credential.title}
          </a>
        </h3>

        <dl className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <KindTerm kind={kind} />

          <MetaSeparator />

          <div>
            <dt className="sr-only">Issued by</dt>
            <dd>
              <span aria-hidden>@</span>
              <span className="ml-0.5">{credential.issuer}</span>
            </dd>
          </div>

          <MetaSeparator />

          <DateTerm label="Issued on" date={date} />
        </dl>
      </div>

      <ArrowUpRightIcon
        className="size-4 text-muted-foreground"
        strokeWidth={1.75}
      />
    </div>
  )
}

function KindTerm({ kind }: { kind: RecognitionKind }) {
  return (
    <div>
      <dt className="sr-only">Type</dt>
      <dd>{KIND_LABELS[kind]}</dd>
    </div>
  )
}

// Month precision for every kind: awards carry no day, and one format keeps
// the merged, date-sorted list scannable.
function DateTerm({ label, date }: { label: string; date: string }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd>
        <time dateTime={date}>{format(new Date(date), "MM.yyyy")}</time>
      </dd>
    </div>
  )
}

function MetaSeparator() {
  return (
    <Separator
      className="data-vertical:h-4 data-vertical:self-center"
      orientation="vertical"
      aria-hidden
    />
  )
}
