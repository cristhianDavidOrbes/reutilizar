import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { CompareCards } from "@/components/compare-cards"
import { Glossary } from "@/components/glossary"
import { MemoryGame } from "@/components/memory-game"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <CompareCards />
        <Glossary />
        <MemoryGame />
      </main>
      <Footer />
    </div>
  )
}
