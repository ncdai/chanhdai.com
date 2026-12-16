import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

import { FONT_LANGUAGES } from "../data"

export function FontLanguages() {
  return (
    <Collapsible className="group/collapsible">
      <p>
        English and Vietnamese, plus {FONT_LANGUAGES.length - 2} other
        languages.
      </p>

      <CollapsibleTrigger
        render={
          <Button
            className="mt-2 mb-1 gap-2 pr-2.5 pl-3 text-foreground"
            variant="outline"
            size="sm"
          >
            <span className="hidden group-data-closed/collapsible:block">
              Show all {FONT_LANGUAGES.length} languages
            </span>

            <span className="hidden group-data-open/collapsible:block">
              Show less
            </span>

            <ChevronDownIcon
              className="group-data-open/collapsible:rotate-180"
              strokeWidth={1.75}
            />
          </Button>
        }
      />

      {/* Stays in the DOM so find-in-page can reveal a language */}
      <CollapsibleContent hiddenUntilFound>
        <ul className="mt-1 columns-2 gap-4 wrap-break-word sm:columns-3">
          {FONT_LANGUAGES.map((language) => (
            <li key={language} className="break-inside-avoid">
              {language}
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}
