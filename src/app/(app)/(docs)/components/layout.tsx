import type { Route } from "next"

import { DocGrid, DocLeftCol } from "@/features/doc/components/doc-layout"
import { getComponentDocsByTitle } from "@/features/doc/data/documents"

import { Sidebar, SidebarContent } from "./sidebar"

export default function ComponentDocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const componentDocs = getComponentDocsByTitle()

  return (
    <DocGrid>
      <DocLeftCol className="-translate-x-2 -translate-y-px pb-3.75">
        <Sidebar>
          <SidebarContent
            items={componentDocs.map((doc) => ({
              title: doc.metadata.title,
              href: `/components/${doc.slug}` as Route,
              isNew: doc.metadata.new,
            }))}
          />
        </Sidebar>
      </DocLeftCol>

      {children}
    </DocGrid>
  )
}
