import { Spinner } from "@/components/ui/spinner"

export function ComponentPreviewLoading() {
  return (
    <Spinner
      className="text-muted-foreground motion-reduce:animate-none"
      aria-label="Loading preview"
    />
  )
}
