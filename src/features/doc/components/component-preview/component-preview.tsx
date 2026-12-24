import { ComponentSource } from "../component-source"
import type { ComponentPreviewTabsProps } from "./component-preview-tabs"
import { ComponentPreviewTabs } from "./component-preview-tabs"

export function ComponentPreview({
  name,
  "data-code-meta": codeMeta,
  ...props
}: ComponentPreviewTabsProps & {
  "data-code-meta"?: string
}) {
  return (
    <ComponentPreviewTabs
      name={name}
      code={
        <ComponentSource
          name={name}
          className="my-0"
          data-code-meta={codeMeta}
        />
      }
      {...props}
    />
  )
}
