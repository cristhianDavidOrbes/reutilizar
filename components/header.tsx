export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-2xl md:text-3xl font-bold text-primary text-balance text-center">
            Upcycling: Before &amp; After
          </h1>
          <p className="text-sm text-muted-foreground text-center text-balance">
            Transform waste into wonderful creations
          </p>
        </div>
      </div>
    </header>
  )
}
