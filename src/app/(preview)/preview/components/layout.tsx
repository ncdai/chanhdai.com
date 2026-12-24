import "dialkit/styles.css"

import { DialRoot } from "dialkit"

export default function ComponentPreviewLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <DialRoot position="top-right" />
    </>
  )
}
