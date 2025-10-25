"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { motion } from "framer-motion"

const vocabulary: Array<{ english: string; spanish: string; definition: string; example: string }> = [
  {
    english: "pallet",
    spanish: "tarima de madera",
    definition: "Wooden platform used to stack or transport goods.",
    example: "We reused pallets to build the new shelf.",
  },
  {
    english: "sand (the wood)",
    spanish: "lijar la madera",
    definition: "Smooth the surface with sandpaper before finishing.",
    example: "Sand every board so the paint looks even.",
  },
  {
    english: "varnish",
    spanish: "barniz / barnizar",
    definition: "Protective finish that seals and adds shine to wood.",
    example: "Apply two coats of varnish to protect the pallet shelf.",
  },
  {
    english: "shelf / bookcase",
    spanish: "repisa / estanteria",
    definition: "Furniture with levels for organising items or books.",
    example: "The finished shelf is perfect for plants and storage.",
  },
  {
    english: "sweater / T-shirt",
    spanish: "sueter / camiseta",
    definition: "Soft piece of clothing made from knit or cotton fabric.",
    example: "An old sweater became the cover of our pillow.",
  },
  {
    english: "sew",
    spanish: "coser",
    definition: "Join fabric pieces together with needle and thread.",
    example: "Sew along the edges, leaving a small gap for stuffing.",
  },
  {
    english: "stuffing",
    spanish: "relleno",
    definition: "Soft filling placed inside pillows or cushions.",
    example: "Use recycled stuffing to keep the project sustainable.",
  },
  {
    english: "cozy",
    spanish: "acogedor",
    definition: "Warm, comfortable, and inviting feeling.",
    example: "The upcycled pillow makes the reading nook feel cozy.",
  },
  {
    english: "home decor",
    spanish: "decoracion del hogar",
    definition: "Objects that make a home look attractive and personal.",
    example: "Handmade decor highlights your style and values.",
  },
  {
    english: "tin can",
    spanish: "lata de hojalata",
    definition: "Metal container often used to store food or drinks.",
    example: "A clean tin can is the base of the upcycled lamp.",
  },
  {
    english: "bulb",
    spanish: "bombilla / foco",
    definition: "Glass or plastic enclosure that produces light.",
    example: "Add a safe LED bulb to finish the lamp.",
  },
  {
    english: "LED",
    spanish: "luz LED",
    definition: "Energy-efficient light source that stays cool.",
    example: "LED lights are ideal for crafts made from metal.",
  },
  {
    english: "decorate",
    spanish: "decorar",
    definition: "Add details or colour to make something more attractive.",
    example: "Decorate the can with paint or patterned holes.",
  },
  {
    english: "drill holes",
    spanish: "perforar orificios",
    definition: "Create small openings in a material using a drill or punch.",
    example: "Drill holes in the can to let the light shine through.",
  },
  {
    english: "reuse / upcycle",
    spanish: "reutilizar / transformar",
    definition: "Transform an old item into something useful with greater value.",
    example: "Upcycling keeps materials out of landfills.",
  },
]

export function Glossary() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredVocabulary = vocabulary.filter((item) => {
    const query = searchTerm.toLowerCase()
    return (
      item.english.toLowerCase().includes(query) ||
      item.spanish.toLowerCase().includes(query) ||
      item.definition.toLowerCase().includes(query) ||
      item.example.toLowerCase().includes(query)
    )
  })

  return (
    <section id="glossary" className="container mx-auto px-4 py-16 bg-muted/30">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Upcycling Vocabulary</h2>
          <p className="text-muted-foreground text-pretty">Key words to support classroom conversations in English</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search the glossary..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="pl-10 rounded-2xl"
            />
          </div>
        </div>

        <Card className="max-w-4xl mx-auto rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Term (EN / ES)</th>
                  <th className="px-6 py-4 text-left font-semibold">Definition</th>
                  <th className="px-6 py-4 text-left font-semibold">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredVocabulary.map((item, index) => (
                  <motion.tr
                    key={item.english}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium">
                      {item.english} <span className="text-muted-foreground">/ {item.spanish}</span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{item.definition}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{item.example}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {filteredVocabulary.length === 0 && (
          <p className="text-center text-muted-foreground">No terms found. Try a different keyword.</p>
        )}
      </motion.div>
    </section>
  )
}
