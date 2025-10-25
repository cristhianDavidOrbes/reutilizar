"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function Hero() {
  const scrollToGame = () => {
    const gameSection = document.getElementById("memory-game")
    gameSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance leading-tight">
            Creative Reuse for a Better Planet
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Discover how everyday items can be transformed into beautiful, functional objects. Learn the art of
            upcycling and give new life to materials that would otherwise be discarded.
          </p>
          <Button size="lg" onClick={scrollToGame} className="rounded-2xl shadow-lg hover:shadow-xl transition-all">
            Play the Game
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl"
        >
          <img src="/colorful-upcycled-crafts-and-recycled-materials-ar.jpg" alt="Upcycling projects" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  )
}
