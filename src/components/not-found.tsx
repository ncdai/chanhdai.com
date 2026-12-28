"use client"

import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { useSoundPreference } from "@/hooks/use-sound-preference"
import { Button } from "@/components/ui/button"
import { Daikanoid } from "@/registry/blocks/not-found-01/components/daikanoid"

export function NotFound() {
  const { isSoundEnabled } = useSoundPreference()

  return (
    <div className="grid min-h-svh place-items-center py-6">
      <section className="max-lg:hidden">
        <Daikanoid soundEnabled={isSoundEnabled} />
      </section>

      <section className="flex flex-col items-center gap-6 lg:hidden">
        <h1 className="font-mono text-8xl font-medium">404</h1>
        <Button
          variant="eink"
          nativeButton={false}
          render={
            <Link href="/">
              Go to Home
              <ArrowRightIcon />
            </Link>
          }
        />
      </section>
    </div>
  )
}
