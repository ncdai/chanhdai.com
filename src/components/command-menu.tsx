"use client"

import React, { useCallback, useEffect, useMemo, useState } from "react"
import { copyWithFeedback } from "@/utils/copy"
import { play } from "@anaarsonist/ruido"
import { useRouter } from "@bprogress/next/app"
import {
  Bookmark02Icon,
  BoxIcon,
  Briefcase08Icon,
  ChartLineData01Icon,
  CheckmarkBadge02Icon,
  ComputerIcon,
  CornerDownLeftIcon,
  Download01Icon,
  FileTextIcon,
  GraduationCapIcon,
  GridViewIcon,
  HeartIcon,
  Layers01Icon,
  Moon02Icon,
  NewsIcon,
  PenTool03Icon,
  QuoteIcon,
  RssIcon,
  SquareDashedIcon,
  Sun03Icon,
  TextFontIcon,
  TextInitialIcon,
  TypeOutlineIcon,
  VolumeHighIcon,
  VolumeOffIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useTheme } from "next-themes"
import { useHotkeys } from "react-hotkeys-hook"

import { trackEvent } from "@/lib/events"
import { useMutationObserver } from "@/hooks/use-mutation-observer"
import { useSoundPreference } from "@/hooks/use-sound-preference"
import { toast } from "@/components/ui/toast"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ds/ui/command"
import { trackBookmarkClick } from "@/features/bookmark/lib/analytics"
import { getBookmarkExternalHref } from "@/features/bookmark/lib/bookmark-link"
import type { BookmarkPreview } from "@/features/bookmark/types"
import type { DocPreview } from "@/features/doc/types/document"
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"

import { ChanhDaiMark, getMarkSVG } from "./chanhdai-mark"
import { getWordmarkSVG } from "./chanhdai-wordmark"
import { Button } from "./ds/ui/button"
import { Kbd, KbdGroup } from "./ds/ui/kbd"
import { ReactIcon, SearchIcon } from "./icons"

type CommandKind =
  | "command"
  | "page"
  | "link"
  | "component"
  | "block"
  | "bookmark"

type CommandLinkItem = {
  title: string
  href: string
  kind: CommandKind
  icon?: React.ReactElement
  iconImage?: string
  shortcut?: string
  keywords?: string[]
  openInNewTab?: boolean
}

type BlockItem = {
  name: string
  description: string
  categories: string[]
}

const MENU_LINKS: CommandLinkItem[] = [
  {
    title: "Home",
    href: "/",
    kind: "page",
    icon: <ChanhDaiMark />,
    shortcut: "GH",
  },
  {
    title: "Components",
    href: "/components",
    kind: "page",
    icon: <ReactIcon />,
    shortcut: "GC",
  },
  {
    title: "Blocks",
    href: "/blocks",
    kind: "page",
    icon: <HugeiconsIcon icon={GridViewIcon} strokeWidth={1.75} />,
    shortcut: "GB",
  },
  {
    title: "Craft",
    href: "/craft",
    kind: "page",
    icon: <HugeiconsIcon icon={PenTool03Icon} strokeWidth={1.75} />,
    shortcut: "GR",
  },
  {
    title: "Font",
    href: "/font",
    kind: "page",
    icon: <HugeiconsIcon icon={TextFontIcon} strokeWidth={1.75} />,
    shortcut: "GF",
  },
  {
    title: "Blog",
    href: "/blog",
    kind: "page",
    icon: <HugeiconsIcon icon={NewsIcon} strokeWidth={1.75} />,
    shortcut: "GL",
  },
  {
    title: "Sponsors",
    href: "/sponsors",
    kind: "page",
    icon: <HugeiconsIcon icon={HeartIcon} strokeWidth={1.75} />,
    shortcut: "GS",
  },
  {
    title: "Bookmarks",
    href: "/bookmarks",
    kind: "page",
    icon: <HugeiconsIcon icon={Bookmark02Icon} strokeWidth={1.75} />,
    shortcut: "GM",
  },
  {
    title: "Insights",
    href: "/insights",
    kind: "page",
    icon: <HugeiconsIcon icon={ChartLineData01Icon} strokeWidth={1.75} />,
    shortcut: "GI",
  },
  {
    title: "Testimonials",
    href: "/testimonials",
    kind: "page",
    icon: <HugeiconsIcon icon={QuoteIcon} strokeWidth={1.75} />,
    shortcut: "GT",
  },
]

const PORTFOLIO_LINKS: CommandLinkItem[] = [
  {
    title: "Hello",
    href: "/#hello",
    kind: "page",
    icon: <HugeiconsIcon icon={TextInitialIcon} strokeWidth={1.75} />,
  },
  {
    title: "Stack",
    href: "/#stack",
    kind: "page",
    icon: <HugeiconsIcon icon={Layers01Icon} strokeWidth={1.75} />,
  },
  {
    title: "Experience",
    href: "/#experience",
    kind: "page",
    icon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
  },
  {
    title: "Education",
    href: "/#education",
    kind: "page",
    icon: <HugeiconsIcon icon={GraduationCapIcon} strokeWidth={1.75} />,
  },
  {
    title: "Projects",
    href: "/#projects",
    kind: "page",
    icon: <HugeiconsIcon icon={BoxIcon} strokeWidth={1.75} />,
  },
  {
    title: "Recognition",
    href: "/#recognition",
    kind: "page",
    icon: <HugeiconsIcon icon={CheckmarkBadge02Icon} strokeWidth={1.75} />,
  },
]

const SOCIAL_LINK_ITEMS: CommandLinkItem[] = SOCIAL_LINKS.map((item) => ({
  title: item.title,
  href: item.href,
  kind: "link",
  icon: SOCIAL_ICONS[item.name],
  openInNewTab: true,
}))

const OTHER_LINK_ITEMS: CommandLinkItem[] = [
  {
    title: "Download vCard",
    href: "/vcard",
    kind: "command",
    icon: <HugeiconsIcon icon={Download01Icon} strokeWidth={1.75} />,
  },
  {
    title: "llms.txt",
    href: "/llms.txt",
    kind: "link",
    icon: <HugeiconsIcon icon={FileTextIcon} strokeWidth={1.75} />,
    openInNewTab: true,
  },
  {
    title: "RSS Feed",
    href: "/rss",
    kind: "link",
    icon: <HugeiconsIcon icon={RssIcon} strokeWidth={1.75} />,
    openInNewTab: true,
  },
]

export function CommandMenu({
  docs,
  blocks,
  bookmarks,
  enabledHotkeys = false,
}: {
  docs: DocPreview[]
  blocks: BlockItem[]
  bookmarks: BookmarkPreview[]
  enabledHotkeys?: boolean
}) {
  const router = useRouter()

  const { setTheme } = useTheme()

  const [open, setOpen] = useState(false)

  const [selectedCommandKind, setSelectedCommandKind] =
    useState<CommandKind | null>(null)

  const { isSoundEnabled, toggleSound } = useSoundPreference()

  // Commands with a sound of their own call `setOpen` instead, so that one
  // action never plays two sounds.
  const handleOpenChange = useCallback((nextOpen: boolean) => {
    setOpen(nextOpen)
    play(nextOpen ? "open" : "close", { emphasis: "subtle" })
  }, [])

  useHotkeys(
    "mod+k, slash",
    (e) => {
      e.preventDefault()

      if (!open) {
        trackEvent({
          name: "open_command_menu",
          properties: {
            method: "keyboard",
            key: e.key === "/" ? "/" : e.metaKey ? "cmd+k" : "ctrl+k",
          },
        })
      }

      handleOpenChange(!open)
    },
    { enabled: enabledHotkeys }
  )

  const handleOpenLink = useCallback(
    (href: string, openInNewTab = false) => {
      handleOpenChange(false)

      trackEvent({
        name: "command_menu_action",
        properties: {
          action: "navigate",
          href: href,
          open_in_new_tab: openInNewTab,
        },
      })

      if (openInNewTab) {
        window.open(href, "_blank", "noopener")
      } else {
        router.push(href)
      }
    },
    [handleOpenChange, router]
  )

  const handleCopyText = useCallback((text: string, message: string) => {
    setOpen(false)
    void copyWithFeedback(text, message, {
      name: "command_menu_action",
      properties: {
        action: "copy",
        text: text,
      },
    })
  }, [])

  const createThemeHandler = useCallback(
    (theme: "light" | "dark" | "system") => () => {
      play("toggle")
      setOpen(false)

      trackEvent({
        name: "command_menu_action",
        properties: {
          action: "change_theme",
          theme: theme,
        },
      })

      setTheme(theme)
    },
    [setTheme]
  )

  const handleToggleSound = () => {
    const isEnabled = toggleSound()
    setOpen(false)

    trackEvent({
      name: "command_menu_action",
      properties: {
        action: "toggle_sound",
        enabled: isEnabled,
      },
    })

    // Turning sound off is silent, so the toast is the only confirmation.
    toast.add({
      type: "success",
      title: isEnabled ? "Sound turned on" : "Sound turned off",
    })
  }

  const components = useMemo(
    () =>
      docs
        .filter((doc) => doc.category === "components")
        .sort((a, b) =>
          a.title.localeCompare(b.title, "en", {
            sensitivity: "base",
          })
        ),
    [docs]
  )

  const componentsGroup = useMemo(() => {
    if (!components || components.length === 0) {
      return null
    }

    return (
      <CommandGroup heading="Components">
        {components.map((component) => {
          return (
            <CommandMenuItem
              key={component.slug}
              keywords={["component"]}
              onHighlight={() => {
                setSelectedCommandKind("component")
              }}
              onSelect={() => {
                handleOpenLink(`/components/${component.slug}`)
              }}
            >
              <ReactIcon />
              <p className="line-clamp-1">{component.title}</p>
            </CommandMenuItem>
          )
        })}
      </CommandGroup>
    )
  }, [components, handleOpenLink])

  const blocksGroup = useMemo(() => {
    if (!blocks || blocks.length === 0) {
      return null
    }

    return (
      <CommandGroup heading="Blocks">
        {blocks.map((block) => {
          return (
            <CommandMenuItem
              key={block.name}
              keywords={["block"]}
              onHighlight={() => {
                setSelectedCommandKind("block")
              }}
              onSelect={() => {
                handleOpenLink(`/blocks/${block.categories[0]}/${block.name}`)
              }}
            >
              <HugeiconsIcon icon={GridViewIcon} strokeWidth={1.75} />
              <p className="line-clamp-1">{block.description}</p>
              <span className="ml-auto font-mono text-xs font-normal text-muted-foreground tabular-nums max-sm:hidden">
                {block.name}
              </span>
            </CommandMenuItem>
          )
        })}
      </CommandGroup>
    )
  }, [blocks, handleOpenLink])

  const blogLinks = useMemo(
    () =>
      docs
        .filter((doc) => doc.category === "blog")
        .map<CommandLinkItem>((doc) => ({
          title: doc.title,
          href: `/blog/${doc.slug}`,
          kind: "page",
          keywords: ["blog"],
        })),
    [docs]
  )

  const bookmarksGroup = useMemo(() => {
    if (!bookmarks || bookmarks.length === 0) {
      return null
    }

    return (
      <CommandGroup heading="Bookmarks">
        {bookmarks.map((bookmark) => {
          return (
            <CommandMenuItem
              key={bookmark.url}
              keywords={["bookmark"]}
              onHighlight={() => {
                setSelectedCommandKind("bookmark")
              }}
              onSelect={() => {
                trackBookmarkClick({
                  url: bookmark.url,
                  surface: "palette",
                })

                handleOpenLink(getBookmarkExternalHref(bookmark.url), true)
              }}
            >
              <HugeiconsIcon icon={Bookmark02Icon} strokeWidth={1.75} />
              <p className="line-clamp-1">{bookmark.title}</p>
            </CommandMenuItem>
          )
        })}
      </CommandGroup>
    )
  }, [bookmarks, handleOpenLink])

  const handleLinkHighlight = useCallback((link: CommandLinkItem) => {
    setSelectedCommandKind(link.kind)
  }, [])

  const handleCommandHighlight = useCallback(() => {
    setSelectedCommandKind("command")
  }, [])

  return (
    <>
      <CommandMenuTrigger
        onClick={() => {
          handleOpenChange(true)
          trackEvent({
            name: "open_command_menu",
            properties: {
              method: "click",
            },
          })
        }}
      />

      <CommandDialog open={open} onOpenChange={handleOpenChange}>
        <CommandMenuInput />

        <div className="bg-background ring-1 ring-border">
          <CommandList className="min-h-80 scroll-fade scroll-py-(--scroll-fade-size) scroll-fade-10">
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandLinkGroup
              heading="Menu"
              links={MENU_LINKS}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandLinkGroup
              heading="Portfolio"
              links={PORTFOLIO_LINKS}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            {componentsGroup}

            {blocksGroup}

            <CommandLinkGroup
              heading="Blog"
              links={blogLinks}
              fallbackIcon={
                <HugeiconsIcon icon={NewsIcon} strokeWidth={1.75} />
              }
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            {bookmarksGroup}

            <CommandLinkGroup
              heading="Social Links"
              links={SOCIAL_LINK_ITEMS}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandGroup heading="Brand Assets">
              <CommandMenuItem
                onHighlight={handleCommandHighlight}
                onSelect={() => {
                  handleCopyText(getMarkSVG(), "Mark as SVG copied")
                }}
              >
                <ChanhDaiMark />
                Copy Mark as SVG
              </CommandMenuItem>

              <CommandMenuItem
                onHighlight={handleCommandHighlight}
                onSelect={() => {
                  handleCopyText(getWordmarkSVG(), "Logotype as SVG copied")
                }}
              >
                <HugeiconsIcon icon={TypeOutlineIcon} strokeWidth={1.75} />
                Copy Logotype as SVG
              </CommandMenuItem>

              <CommandMenuItem
                onHighlight={() => {
                  setSelectedCommandKind("link")
                }}
                onSelect={() => handleOpenLink("/blog/chanhdai-brand")}
              >
                <HugeiconsIcon icon={SquareDashedIcon} strokeWidth={1.75} />
                Brand Guidelines
              </CommandMenuItem>

              <CommandMenuItem onHighlight={handleCommandHighlight} asChild>
                <a
                  href="https://assets.chanhdai.com/chanhdai-brand.zip"
                  download
                >
                  <HugeiconsIcon icon={Download01Icon} strokeWidth={1.75} />
                  Download Brand Assets
                </a>
              </CommandMenuItem>
            </CommandGroup>

            <CommandGroup heading="Theme">
              <CommandMenuItem
                keywords={["theme"]}
                onHighlight={handleCommandHighlight}
                onSelect={createThemeHandler("light")}
              >
                <HugeiconsIcon icon={Sun03Icon} strokeWidth={1.75} />
                Light
              </CommandMenuItem>
              <CommandMenuItem
                keywords={["theme"]}
                onHighlight={handleCommandHighlight}
                onSelect={createThemeHandler("dark")}
              >
                <HugeiconsIcon icon={Moon02Icon} strokeWidth={1.75} />
                Dark
              </CommandMenuItem>
              <CommandMenuItem
                keywords={["theme"]}
                onHighlight={handleCommandHighlight}
                onSelect={createThemeHandler("system")}
              >
                <HugeiconsIcon icon={ComputerIcon} strokeWidth={1.75} />
                System
              </CommandMenuItem>
            </CommandGroup>

            <CommandGroup heading="Sound">
              <CommandMenuItem
                keywords={["mute", "unmute", "audio", "volume"]}
                onHighlight={handleCommandHighlight}
                onSelect={handleToggleSound}
              >
                <HugeiconsIcon
                  icon={isSoundEnabled ? VolumeOffIcon : VolumeHighIcon}
                  strokeWidth={1.75}
                />
                {isSoundEnabled ? "Turn Off Sound" : "Turn On Sound"}
              </CommandMenuItem>
            </CommandGroup>

            <CommandLinkGroup
              heading="Other"
              links={OTHER_LINK_ITEMS}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />
          </CommandList>
        </div>

        <CommandMenuFooter selectedCommandKind={selectedCommandKind} />
      </CommandDialog>
    </>
  )
}

export default CommandMenu

function CommandMenuTrigger({ ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="command-menu-trigger"
      className="gap-1.5 border-none px-1.5 text-muted-foreground will-change-[scale] select-none"
      variant="ghost"
      size="sm"
      {...props}
    >
      <SearchIcon />

      <span className="font-sans text-sm/4 font-medium sm:sr-only">
        Search…
      </span>

      {/* Tablets rarely have a keyboard, and the header has no room for the
      hint until md. */}
      <KbdGroup className="hidden gap-0.75 md:in-[.os-macos_&]:flex">
        <Kbd className="w-5 min-w-auto">⌘</Kbd>
        <Kbd className="w-5 min-w-auto">K</Kbd>
      </KbdGroup>

      <KbdGroup className="hidden gap-0.75 md:not-[.os-macos_&]:flex">
        <Kbd>Ctrl</Kbd>
        <Kbd className="w-5 min-w-auto">K</Kbd>
      </KbdGroup>
    </Button>
  )
}

function CommandMenuInput() {
  const [searchValue, setSearchValue] = useState("")

  useEffect(() => {
    if (searchValue.length >= 2) {
      const timeoutId = setTimeout(() => {
        trackEvent({
          name: "command_menu_search",
          properties: {
            query: searchValue,
            query_length: searchValue.length,
          },
        })
      }, 500)

      return () => clearTimeout(timeoutId)
    }
  }, [searchValue])

  return (
    <CommandInput
      placeholder="Type a command or search…"
      value={searchValue}
      onValueChange={setSearchValue}
    />
  )
}

function CommandMenuItem({
  children,
  onHighlight,
  ...props
}: React.ComponentProps<typeof CommandItem> & {
  onHighlight?: () => void
  "data-selected"?: string
  "aria-selected"?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)

  useMutationObserver(ref, (mutations) => {
    mutations.forEach((mutation) => {
      if (
        mutation.type === "attributes" &&
        mutation.attributeName === "aria-selected" &&
        ref.current?.getAttribute("aria-selected") === "true"
      ) {
        onHighlight?.()
      }
    })
  })

  return (
    <CommandItem ref={ref} {...props}>
      {children}
    </CommandItem>
  )
}

function CommandLinkGroup({
  heading,
  links,
  fallbackIcon,
  onLinkHighlight,
  onLinkSelect,
}: {
  heading: string
  links: CommandLinkItem[]
  fallbackIcon?: React.ReactElement
  onLinkHighlight: (link: CommandLinkItem) => void
  onLinkSelect: (href: string, openInNewTab?: boolean) => void
}) {
  return (
    <CommandGroup heading={heading}>
      {links.map((link) => {
        const icon = link?.icon ?? fallbackIcon ?? <React.Fragment />

        return (
          <CommandMenuItem
            key={link.href}
            keywords={link.keywords}
            onHighlight={() => onLinkHighlight(link)}
            onSelect={() => onLinkSelect(link.href, link.openInNewTab)}
          >
            {link?.iconImage ? (
              <img
                className="size-4 rounded-sm"
                src={link.iconImage}
                alt={link.title}
              />
            ) : (
              icon
            )}

            <p className="line-clamp-1">{link.title}</p>

            {link.shortcut && (
              <CommandShortcut className="font-mono tracking-[0.2em] max-sm:hidden">
                {link.shortcut}
              </CommandShortcut>
            )}
          </CommandMenuItem>
        )
      })}
    </CommandGroup>
  )
}

const ENTER_ACTION_LABELS: Record<CommandKind, string> = {
  command: "Run command",
  page: "Go to page",
  link: "Open link",
  component: "Go to component",
  block: "Go to block",
  bookmark: "Open bookmark",
}

function CommandMenuFooter({
  selectedCommandKind,
}: {
  selectedCommandKind: CommandKind | null
}) {
  return (
    <>
      <div className="flex h-10" />

      <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-between gap-2 px-4 text-xs font-medium">
        <ChanhDaiMark className="size-6 text-muted-foreground" />

        <div className="flex items-center gap-2 max-sm:hidden">
          <span>{ENTER_ACTION_LABELS[selectedCommandKind ?? "page"]}</span>
          <Kbd>
            <HugeiconsIcon icon={CornerDownLeftIcon} strokeWidth={1.75} />
          </Kbd>
        </div>
      </div>
    </>
  )
}
