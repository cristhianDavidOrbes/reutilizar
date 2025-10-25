"use client"

import { useEffect, useState } from "react"
import Image, { type StaticImageData } from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AnimatePresence, motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import confetti from "canvas-confetti"

import palletAntes from "@/imagenes/pallet-antes.jpg"
import palletDespues from "@/imagenes/pallet-despues.jpg"
import cojinAntes from "@/imagenes/cojin-antes.jpg"
import cojinDespues from "@/imagenes/cojin-despues.jpg"
import lataAntes from "@/imagenes/lata-antes.jpg"
import lataDespues from "@/imagenes/lata-despues.jpg"

type PairCard = {
  key: string
  label: string
  image: StaticImageData
}

type PairDefinition = {
  id: string
  cards: PairCard[]
  question: string
}

type GameCard = {
  id: number
  pairId: string
  label: string
  image: StaticImageData
  isFlipped: boolean
  isMatched: boolean
}

const pairDefinitions: PairDefinition[] = [
  {
    id: "pallet",
    cards: [
      { key: "pallet-material", label: "Reclaimed pallet boards", image: palletAntes },
      { key: "pallet-result", label: "Finished pallet shelf", image: palletDespues },
    ],
    question: "What material do you reuse to build the shelf?",
  },
  {
    id: "pillow",
    cards: [
      { key: "pillow-material", label: "Recycled sweater", image: cojinAntes },
      { key: "pillow-result", label: "Handmade pillow", image: cojinDespues },
    ],
    question: "Which clothing item do you repurpose to make the pillow?",
  },
  {
    id: "can",
    cards: [
      { key: "can-material", label: "Clean metal can", image: lataAntes },
      { key: "can-result", label: "Tin can lamp", image: lataDespues },
    ],
    question: "What metal object becomes the body of the lamp?",
  },
]

const TOTAL_PAIRS = pairDefinitions.length
const pairDictionary = Object.fromEntries(pairDefinitions.map((pair) => [pair.id, pair])) as Record<string, PairDefinition>

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

function initializeCards(): GameCard[] {
  let idCounter = 0
  const cards: GameCard[] = pairDefinitions.flatMap((pair) =>
    pair.cards.map((card) => ({
      id: idCounter++,
      pairId: pair.id,
      label: card.label,
      image: card.image,
      isFlipped: false,
      isMatched: false,
    })),
  )
  return shuffleArray(cards)
}

export function MemoryGame() {
  const [cards, setCards] = useState<GameCard[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [attempts, setAttempts] = useState(0)
  const [matches, setMatches] = useState(0)
  const [showError, setShowError] = useState(false)
  const [pendingPairId, setPendingPairId] = useState<string | null>(null)
  const [showQuestion, setShowQuestion] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [bestScore, setBestScore] = useState<number | null>(null)

  const questionData = pendingPairId ? pairDictionary[pendingPairId] : null
  const inputBlocked = showError || showQuestion

  useEffect(() => {
    setCards(initializeCards())

    const saved = localStorage.getItem("upcycling-best-score")
    if (saved) {
      const parsed = Number.parseInt(saved, 10)
      if (!Number.isNaN(parsed)) {
        setBestScore(parsed)
      }
    }
  }, [])

  useEffect(() => {
    if (matches === TOTAL_PAIRS && !gameWon) {
      setGameWon(true)
      confetti({
        particleCount: 200,
        spread: 80,
        origin: { y: 0.6 },
        gravity: 0.9,
      })

      if (bestScore === null || attempts < bestScore) {
        setBestScore(attempts)
        localStorage.setItem("upcycling-best-score", attempts.toString())
      }
    }
  }, [matches, gameWon, attempts, bestScore])

  const resetFlippedCards = () => {
    setCards((prev) => prev.map((card) => (card.isMatched ? card : { ...card, isFlipped: false })))
    setFlippedCards([])
  }

  const closeQuestion = () => {
    setShowQuestion(false)
    setPendingPairId(null)
    resetFlippedCards()
  }

  const handleCardClick = (id: number) => {
    if (inputBlocked) {
      return
    }

    const targetCard = cards.find((card) => card.id === id)
    if (!targetCard || targetCard.isFlipped || targetCard.isMatched) {
      return
    }

    const updatedCards = cards.map((card) => (card.id === id ? { ...card, isFlipped: true } : card))
    const updatedFlipped = [...flippedCards, id]

    setCards(updatedCards)
    setFlippedCards(updatedFlipped)

    if (updatedFlipped.length !== 2) {
      return
    }

    const [firstId, secondId] = updatedFlipped
    const firstCard = updatedCards.find((card) => card.id === firstId)
    const secondCard = updatedCards.find((card) => card.id === secondId)

    if (!firstCard || !secondCard) {
      return
    }

    if (firstCard.pairId === secondCard.pairId && firstCard.id !== secondCard.id) {
      setTimeout(() => {
        setCards((prev) =>
          prev.map((card) =>
            card.id === firstId || card.id === secondId ? { ...card, isMatched: true } : card,
          ),
        )
        setMatches((prev) => prev + 1)
        setFlippedCards([])
      }, 360)
      return
    }

    setAttempts((prev) => prev + 1)
    setPendingPairId(firstCard.pairId)
    setTimeout(() => {
      setShowError(true)
    }, 300)
  }

  const handleErrorDialogChange = (open: boolean) => {
    if (open) {
      setShowError(true)
      return
    }
    setShowError(false)
    setShowQuestion(true)
  }

  const handleQuestionDialogChange = (open: boolean) => {
    if (open) {
      setShowQuestion(true)
      return
    }
    closeQuestion()
  }

  const handleContinueAfterQuestion = () => {
    closeQuestion()
  }

  const resetGame = () => {
    setCards(initializeCards())
    setFlippedCards([])
    setAttempts(0)
    setMatches(0)
    setShowError(false)
    setPendingPairId(null)
    setShowQuestion(false)
    setGameWon(false)
  }

  return (
    <section id="memory-game" className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Creative Memory Challenge</h2>
          <p className="text-muted-foreground text-pretty">
            Find each upcycling pair. If you miss, read the question aloud in English and share your answer in class.
          </p>
        </div>

        <div className="flex justify-center gap-8 text-center">
          <div>
            <p className="text-sm text-muted-foreground">Attempts</p>
            <p className="text-2xl font-bold text-primary">{attempts}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Matches</p>
            <p className="text-2xl font-bold text-accent">
              {matches}/{TOTAL_PAIRS}
            </p>
          </div>
          {bestScore !== null && (
            <div>
              <p className="text-sm text-muted-foreground">Best score</p>
              <p className="text-2xl font-bold text-secondary-foreground">{bestScore}</p>
            </div>
          )}
        </div>

        <div className="max-w-xl mx-auto">
          <div className="grid grid-cols-3 gap-4">
            {cards.map((card) => (
              <motion.div
                key={card.id}
                className="h-full"
                whileHover={{ scale: card.isMatched || inputBlocked ? 1 : 1.05 }}
                whileTap={{ scale: card.isMatched || inputBlocked ? 1 : 0.95 }}
              >
                <Card
                  className={`rounded-2xl cursor-pointer transition-all shadow-md hover:shadow-lg h-52 sm:h-56 ${
                    card.isMatched ? "opacity-60 cursor-default" : inputBlocked ? "pointer-events-none" : ""
                  }`}
                  onClick={() => handleCardClick(card.id)}
                >
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-3">
                    <AnimatePresence mode="wait">
                      {card.isFlipped || card.isMatched ? (
                        <motion.div
                          key={`front-${card.id}`}
                          initial={{ rotateY: 90 }}
                          animate={{ rotateY: 0 }}
                          exit={{ rotateY: 90 }}
                          transition={{ duration: 0.28 }}
                          className="flex flex-col items-center gap-2 w-full"
                        >
                          <div className="h-32 w-full overflow-hidden rounded-lg bg-muted">
                            <Image
                              src={card.image}
                              alt={card.label}
                              className="h-full w-full object-cover"
                              sizes="120px"
                              placeholder="blur"
                            />
                          </div>
                          <p className="text-xs font-semibold text-foreground text-center leading-tight">{card.label}</p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key={`back-${card.id}`}
                          initial={{ rotateY: 90 }}
                          animate={{ rotateY: 0 }}
                          exit={{ rotateY: 90 }}
                          transition={{ duration: 0.28 }}
                          className="w-full h-full rounded-lg bg-primary/10 flex items-center justify-center"
                        >
                          <div className="w-10 h-10 rounded-full bg-primary/20" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <Dialog open={showError} onOpenChange={handleErrorDialogChange}>
          <DialogContent className="rounded-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl text-destructive">That pair does not match</DialogTitle>
              <DialogDescription className="text-base pt-4">
                Take another look at the images, then read the question to practise your spoken answer.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-end pt-4">
              <Button onClick={() => handleErrorDialogChange(false)} className="rounded-xl">
                Ready
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={showQuestion} onOpenChange={handleQuestionDialogChange}>
          <DialogContent
            className="rounded-2xl"
            onInteractOutside={(event) => event.preventDefault()}
            onEscapeKeyDown={(event) => event.preventDefault()}
          >
            <DialogHeader>
              <DialogTitle className="text-xl">Open question</DialogTitle>
              <DialogDescription className="text-base pt-4">{questionData?.question}</DialogDescription>
            </DialogHeader>
            <div className="flex justify-end pt-4">
              <Button onClick={handleContinueAfterQuestion} className="rounded-xl">
                Continue
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={gameWon} onOpenChange={(open) => (!open ? setGameWon(false) : setGameWon(true))}>
          <DialogContent className="rounded-2xl">
            <DialogHeader className="items-center text-center space-y-3">
              <AnimatePresence>
                {gameWon && (
                  <motion.div
                    initial={{ scale: 0.6, rotate: -10, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.45, type: "spring", bounce: 0.4 }}
                    className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center"
                  >
                    <Sparkles className="w-9 h-9 text-primary" aria-hidden="true" />
                  </motion.div>
                )}
              </AnimatePresence>
              <DialogTitle className="text-3xl font-bold">You won!</DialogTitle>
              <DialogDescription className="text-base">
                You finished the challenge in {attempts} attempts.
                {bestScore === attempts && <span className="block text-accent font-semibold mt-2">New personal best.</span>}
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center pt-4">
              <Button onClick={resetGame} size="lg" className="rounded-2xl">
                Play again
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>
    </section>
  )
}
