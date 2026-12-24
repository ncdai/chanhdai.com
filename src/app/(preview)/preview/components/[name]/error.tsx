"use client"

import type { ErrorInfo } from "next/error"

import { ComponentPreviewError } from "@/features/doc/components/component-preview/component-preview-error"

export default function PreviewError({ retry }: ErrorInfo) {
  return (
    <div className="grid min-h-svh place-items-center">
      <ComponentPreviewError retry={retry} />
    </div>
  )
}
