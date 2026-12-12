export default function AppLayoutWide({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="container mx-auto border-x border-x-line pt-12">
      {children}
    </div>
  )
}
