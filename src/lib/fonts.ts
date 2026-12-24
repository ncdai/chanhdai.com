import localFont from "next/font/local"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { GeistSerif } from "geist/font/serif/variable"

const fontHandwritten = localFont({
  src: "../assets/fonts/DaiViet-Regular.woff2",
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-handwritten",
})

// Only the iPod uses it, so it loads on demand instead of on every page.
const fontChicagoKare = localFont({
  src: "../assets/fonts/ChicagoKare-Regular.woff2",
  weight: "400",
  display: "block",
  preload: false,
  variable: "--font-chicago-kare",
})

export const fontVariables = [
  GeistSans.variable,
  GeistMono.variable,
  GeistSerif.variable,
  fontHandwritten.variable,
  fontChicagoKare.variable,
  "[--font-sans:var(--font-geist-sans)]",
  "[--font-serif:var(--font-geist-serif)]",
  "[--font-mono:var(--font-geist-mono)]",
].join(" ")
