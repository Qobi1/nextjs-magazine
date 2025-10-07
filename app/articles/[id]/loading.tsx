export default function Loading() {
  return (
    <div className="flex flex-col">
      <div className="border-b border-border/40">
        <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8 lg:py-16">
          <div className="h-6 w-24 bg-muted rounded animate-pulse mb-6" />
          <div className="h-12 w-3/4 bg-muted rounded animate-pulse mb-6" />
          <div className="h-6 w-full bg-muted rounded animate-pulse mb-4" />
          <div className="h-6 w-2/3 bg-muted rounded animate-pulse" />
        </div>
      </div>
    </div>
  )
}
