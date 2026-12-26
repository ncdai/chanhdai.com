import { LogosWave } from "@/registry/components/logos-wave"
import { SPONSORS } from "@/features/sponsor/data"

export default function LogosWaveDemo() {
  return (
    <LogosWave className="max-w-5xl">
      {SPONSORS.map((sponsor) => (
        <sponsor.logo
          key={sponsor.name}
          role="img"
          aria-label={sponsor.name}
          className="h-auto w-full max-w-36 scale-125"
        />
      ))}
    </LogosWave>
  )
}
