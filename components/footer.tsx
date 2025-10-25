"use client"

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="border-t border-border bg-muted/30 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">&copy; 2025 Upcycling Education. Created with v0.</p>
          <div className="flex gap-6">
            <button
              onClick={() => scrollToSection("glossary")}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Go to the glossary
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Back to the cards
            </button>
            <button
              onClick={() => scrollToSection("memory-game")}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Jump to the game
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
