import { Button } from "@/components/ds/ui/button"

export function ComponentPreviewError({ retry }: { retry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 p-4 text-center">
      <p role="alert" className="text-sm text-muted-foreground">
        Unable to load preview
      </p>
      <Button
        size="sm"
        variant="outline"
        onClick={(event) => {
          // Return focus to the panel before the retry button unmounts.
          event.currentTarget
            .closest<HTMLElement>('[role="tabpanel"]')
            ?.focus({ preventScroll: true })
          retry()
        }}
      >
        Try again
      </Button>
    </div>
  )
}
