import { cn } from "@/lib/utils"
import {
  Dimension,
  DimensionExtensionLine,
  DimensionLine,
} from "@/components/dimension"

function FrameWidthDimension({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "hidden border-x border-x-line pt-2 min-[49rem]:block",
        className
      )}
    >
      <div className="relative h-4">
        <Dimension className="absolute -inset-x-px inset-y-0">
          <DimensionExtensionLine className="inset-y-0 left-0" />
          <DimensionExtensionLine className="inset-y-0 right-0" />
          <DimensionLine className="absolute inset-x-0 top-1/2 -translate-y-1/2">
            768
          </DimensionLine>
        </Dimension>
      </div>
    </div>
  )
}

export { FrameWidthDimension }
