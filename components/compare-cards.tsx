"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ArrowLeftRight } from "lucide-react"

import palletAntes from "@/imagenes/pallet-antes.jpg"
import palletDespues from "@/imagenes/pallet-despues.jpg"
import cojinAntes from "@/imagenes/cojin-antes.jpg"
import cojinDespues from "@/imagenes/cojin-despues.jpg"
import lataAntes from "@/imagenes/lata-antes.jpg"
import lataDespues from "@/imagenes/lata-despues.jpg"

const projects = [
  {
    id: "pallet-shelf",
    title: "Pallet Shelf Makeover",
    before: {
      title: "Before: Reclaimed pallets",
      image: palletAntes,
      caption: "Choose sturdy pallets and sand the boards smooth.",
    },
    after: {
      title: "After: Finished shelf",
      image: palletDespues,
      caption: "Seal with varnish or paint to protect the wood.",
    },
    madeFrom: "Reclaimed pallets, sandpaper, screws, and paint or varnish.",
    howItsMade:
      "Disassemble the pallet, sand the planks, cut the pieces you need, and screw them together to build a shelf.",
    whyInteresting: "It turns discarded wood into durable, eye-catching furniture.",
  },
  {
    id: "sweater-pillow",
    title: "Sweater Pillow Refresh",
    before: {
      title: "Before: Knit sweater",
      image: cojinAntes,
      caption: "Pick a clean sweater without large holes.",
    },
    after: {
      title: "After: Cozy pillow",
      image: cojinDespues,
      caption: "Fill it with soft stuffing and close the seam.",
    },
    madeFrom: "A sweater or T-shirt, thread, a needle, and soft stuffing.",
    howItsMade: "Cut two squares, sew them inside out, leave an opening to stuff, and stitch it closed.",
    whyInteresting: "You give forgotten clothes a second life as custom decor.",
  },
  {
    id: "tin-can-lamp",
    title: "Tin Can Lamp Transformation",
    before: {
      title: "Before: Washed can",
      image: lataAntes,
      caption: "Wash and dry the can to remove any residue.",
    },
    after: {
      title: "After: Ambient lamp",
      image: lataDespues,
      caption: "Punch a pattern and add a safe LED light inside.",
    },
    madeFrom: "A metal can, paint, a drill or hole punch, and an LED light.",
    howItsMade:
      "Mark the design, pierce the holes carefully, decorate the can, and install the light or LED candle.",
    whyInteresting: "It turns ordinary metal waste into a sustainable lighting piece.",
  },
] as const

type Project = (typeof projects)[number]

function CompareCard({ project }: { project: Project }) {
  const [showAfter, setShowAfter] = useState(false)
  const [likes, setLikes] = useState(0)

  const activeStage = useMemo(() => (showAfter ? project.after : project.before), [project.after, project.before, showAfter])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto"
    >
      <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <Badge className="bg-primary text-primary-foreground rounded-full px-3 py-1">Upcycle</Badge>
            <button
              onClick={() => setLikes((prev) => prev + 1)}
              className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
              type="button"
            >
              <Heart className={`w-5 h-5 ${likes > 0 ? "fill-accent text-accent" : ""}`} aria-hidden="true" />
              <span className="text-sm font-medium">{likes}</span>
            </button>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-balance">{project.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{activeStage.title}</p>
          </div>

          <div className="relative">
            <div className="h-56 sm:h-64 rounded-xl overflow-hidden bg-muted mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.title}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.28 }}
                  className="w-full h-full"
                >
                  <Image
                    src={activeStage.image}
                    alt={activeStage.title}
                    className="w-full h-full object-cover"
                    placeholder="blur"
                    sizes="(max-width: 768px) 90vw, 600px"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="text-sm text-muted-foreground text-center mt-3">{activeStage.caption}</p>

            <div className="flex justify-center mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAfter((prev) => !prev)}
                className="rounded-full shadow-md hover:shadow-lg transition-all gap-2"
              >
                <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                {showAfter ? "Show before" : "Reveal result"}
              </Button>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Key materials</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.madeFrom}</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Key steps</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.howItsMade}</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Why it works</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.whyInteresting}</p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

export function CompareCards() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="space-y-12">
        {projects.map((project) => (
          <CompareCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
