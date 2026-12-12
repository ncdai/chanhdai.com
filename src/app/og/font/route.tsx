import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { ChanhDaiMark } from "@/components/chanhdai-mark"
import { FONT } from "@/features/font/data"

const fontsDir = join(process.cwd(), "src/assets/fonts")
const daiViet = readDaiVietForOg()
const geistMono = readFileSync(join(fontsDir, "GeistMono-Regular.ttf"))

function readDaiVietForOg() {
  const font = readFileSync(join(fontsDir, "DaiViet-Regular.otf"))
  const tableCount = font.readUInt16BE(4)
  const headerSize = 12
  const recordSize = 16

  // Next's OG parser throws on "ltag", so mask its tag in this buffer only.
  for (let index = 0; index < tableCount; index++) {
    const offset = headerSize + index * recordSize
    if (font.toString("ascii", offset, offset + 4) === "ltag") {
      font.write("LTAG", offset, "ascii")
      break
    }
  }

  return font
}

export function GET() {
  return new ImageResponse(
    <div
      tw="flex h-full w-full flex-col items-center justify-center"
      style={{
        backgroundColor: "#2b2fe0",
        color: "#ffdf3d",
        fontFamily: FONT.name,
      }}
    >
      <div tw="absolute inset-y-0 left-12 flex w-px border border-current opacity-20" />
      <div tw="absolute inset-y-0 right-12 flex w-px border border-current opacity-20" />
      <div tw="absolute inset-x-0 top-12 flex h-px border border-current opacity-20" />
      <div tw="absolute inset-x-0 bottom-12 flex h-px border border-current opacity-20" />
      <div tw="absolute inset-x-0 top-36 bottom-36 flex border-t-2 border-b-2 border-current opacity-20" />
      <div tw="absolute inset-x-18 top-12 flex h-24 items-center justify-between">
        <ChanhDaiMark width={88} height={44} />
        <div style={{ fontFamily: "Geist Mono", fontSize: 28 }}>
          HANDWRITTEN FONT
        </div>
      </div>
      <div style={{ fontSize: 256, lineHeight: 1, letterSpacing: "-0.05em" }}>
        {FONT.name}
      </div>
      <div
        tw="absolute bottom-12 flex h-24 items-center"
        style={{ fontSize: 56 }}
      >
        Nét chữ nết người.
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: FONT.name, data: daiViet, weight: 400 },
        { name: "Geist Mono", data: geistMono, weight: 400 },
      ],
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    }
  )
}
