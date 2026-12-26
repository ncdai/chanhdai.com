import type { Metadata } from "next"

import LogosWaveDemo from "@/registry/examples/logos-wave-demo"

export const metadata: Metadata = {
  title: "Logos wave demo",
  description: "A staggered wave of logos inspired by Tailark.",
  robots: { index: false },
}

export default function LogosWaveDemoPage() {
  return (
    <main className="grid min-h-dvh grid-cols-1 place-items-center p-4">
      <LogosWaveDemo />
    </main>
  )
}
