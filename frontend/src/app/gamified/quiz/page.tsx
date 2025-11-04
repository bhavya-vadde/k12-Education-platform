"use client"

import React, { useEffect, useState, useRef } from "react"
import Navigation from "@/components/navigation"
import { useRouter, useSearchParams } from "next/navigation"

const SUBJECTS = ["Math", "Science", "English"] as const

type Subject = typeof SUBJECTS[number]

interface Question {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

interface Badges {
  fast: boolean
  accuracy: boolean
  levelup: boolean
}

interface Toast {
  id: string
  msg: string
}

interface Confetti {
  id: string
  x: number
  y: number
  color: string
  delay: number
}

export default function QuizPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const grade = searchParams.get("grade") || "5"
  const subject = (searchParams.get("subject") as Subject) || "Math"
  const curriculum = searchParams.get("curriculum") || "US"

  // Quiz state
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)

  // Stats & badges
  const [points, setPoints] = useState(0)
  const [level, setLevel] = useState(1)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [badges, setBadges] = useState<Badges>({ fast: false, accuracy: false, levelup: false })

  // Completion modal & toasts
  const [showSummary, setShowSummary] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [confetti, setConfetti] = useState<Confetti[]>([])
  const [isCorrect, setIsCorrect] = useState(false)

  function toast(msg: string, opts: { duration?: number } = {}) {
    const id = Math.random().toString(36).slice(2, 9)
    setToasts((t) => [...t, { id, msg }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), opts.duration || 2500)
  }

  function createConfetti() {
    const colors = ["#10b981", "#14b8a6", "#0ea5e9", "#3b82f6", "#8b5cf6", "#ec4899"]
    const newConfetti: Confetti[] = []
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: Math.random().toString(36).slice(2, 9),
        x: Math.random() * 100,
        y: -10,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
      })
    }
    setConfetti(newConfetti)
    setTimeout(() => setConfetti([]), 3000)
  }

  function shuffle<T>(arr: T[]): T[] {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }

  function generateQuestions(subject: Subject, grade: string): Question[] {
    if (subject === "Math") {
      const base = isNaN(Number(grade)) ? 5 : Math.max(3, Math.min(12, Number(grade)))
      const qs: Question[] = []

      for (let i = 0; i < 6; i++) {
        const a = Math.floor(Math.random() * base) + base
        const b = Math.floor(Math.random() * base) + (i % 2 === 0 ? base : Math.max(1, Math.floor(base / 2)))
        const op = i % 2 === 0 ? "+" : "-"
        const ans = op === "+" ? a + b : a - b
        const options = shuffle([ans, ans + 1, ans - 1, ans + 2]).map(String)

        qs.push({
          id: `m-${i}`,
          prompt: `What is ${a} ${op} ${b}?`,
          options,
          correctIndex: options.indexOf(String(ans)),
          explanation: `Compute ${a} ${op} ${b} = ${ans}.`,
        })
      }
      return qs
    }

    if (subject === "Science") {
      return [
        {
          id: "s-1",
          prompt: "What gas do plants release during photosynthesis?",
          options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
          correctIndex: 0,
          explanation: "Photosynthesis produces oxygen as plants convert sunlight into energy.",
        },
        {
          id: "s-2",
          prompt: "Which part of the cell contains genetic material?",
          options: ["Nucleus", "Cell wall", "Chloroplast", "Vacuole"],
          correctIndex: 0,
          explanation: "The nucleus contains DNA, the cell's genetic material.",
        },
        {
          id: "s-3",
          prompt: "Water changes from liquid to gas in which process?",
          options: ["Evaporation", "Condensation", "Precipitation", "Freezing"],
          correctIndex: 0,
          explanation: "Evaporation is the process of liquid turning into vapor due to heat.",
        },
      ]
    }

    return [
      {
        id: "e-1",
        prompt: "Choose the synonym for 'happy'",
        options: ["Joyful", "Angry", "Tired", "Hungry"],
        correctIndex: 0,
        explanation: "'Joyful' is a synonym for 'happy'.",
      },
      {
        id: "e-2",
        prompt: "What is the plural of 'mouse'?",
        options: ["Mice", "Mouses", "Mices", "Mouse"],
        correctIndex: 0,
        explanation: "The irregular plural of 'mouse' is 'mice'.",
      },
      {
        id: "e-3",
        prompt: "Fill in the blank: She ___ to school.",
        options: ["goes", "go", "going", "gone"],
        correctIndex: 0,
        explanation: "'She goes' is the correct third-person singular present form.",
      },
    ]
  }

  useEffect(() => {
    const qs = generateQuestions(subject, grade)
    setQuestions(qs)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [subject, grade])

  function handleSelectOption(i: number) {
    if (revealed) return

    setSelectedIndex(i)
    const q = questions[currentIndex]
    const correct = i === q.correctIndex
    setIsCorrect(correct)
    setRevealed(true)

    if (correct) {
      createConfetti()
      toast("Excellent! ✨", { duration: 1500 })
      const newPoints = points + 100 + streak * 10
      const newStreak = streak + 1
      setPoints(newPoints)
      setCorrectCount((c) => c + 1)
      setStreak(newStreak)
      setBestStreak((b) => Math.max(b, newStreak))

      const newLevel = Math.floor(newPoints / 300) + 1
      if (newLevel !== level) {
        setLevel(newLevel)
        toast(`🎉 Level Up! You're now Level ${newLevel}`, { duration: 3000 })
      }

      setBadges((prev) => {
        const next = { ...prev }
        if (newStreak >= 3) next.fast = true
        if (Math.round(((correctCount + 1) / (currentIndex + 1)) * 100) >= 80) next.accuracy = true
        if (newLevel >= 2) next.levelup = true

        if (!prev.fast && next.fast) toast("🏆 Badge Unlocked: Fast Learner", { duration: 3000 })
        if (!prev.accuracy && next.accuracy) toast("🏆 Badge Unlocked: Accuracy Pro", { duration: 3000 })
        if (!prev.levelup && next.levelup) toast("🏆 Badge Unlocked: Level Up", { duration: 3000 })

        return next
      })
    } else {
      toast("Keep going! 💪", { duration: 1500 })
      setStreak(0)
    }
  }

  function handleNextQuestion() {
    if (!revealed) return

    if (currentIndex + 1 >= questions.length) {
      setShowSummary(true)
      createConfetti()
      return
    }

    setCurrentIndex((c) => c + 1)
    setSelectedIndex(null)
    setRevealed(false)
    setIsCorrect(false)
  }

  function handleRestart() {
    router.push(`/gamified?curriculum=${curriculum}`)
  }

  function handleContinueFromSummary() {
    const idx = SUBJECTS.indexOf(subject)
    const next = SUBJECTS[(idx + 1) % SUBJECTS.length]
    router.push(`/gamified/quiz?grade=${grade}&subject=${next}&curriculum=${curriculum}`)
  }

  const progress = questions.length ? ((currentIndex + (revealed ? 1 : 0)) / questions.length) * 100 : 0
  const accuracy = currentIndex ? (correctCount / (currentIndex + (revealed ? 1 : 0))) * 100 : 0

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-500/10 to-blue-50 relative overflow-hidden">
      <Navigation />
      
      {/* Confetti */}
      {confetti.map((c) => (
        <div
          key={c.id}
          className="fixed pointer-events-none animate-confetti z-50"
          style={{
            left: `${c.x}%`,
            top: `${c.y}%`,
            width: "10px",
            height: "10px",
            backgroundColor: c.color,
            borderRadius: "50%",
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}

      {/* Floating particles background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              background: `linear-gradient(135deg, #${Math.floor(Math.random() * 16777215).toString(16)}, #${Math.floor(Math.random() * 16777215).toString(16)})`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>

      <div className="p-6 pt-24 relative z-10">
        <main className="mx-auto max-w-5xl">
          {/* Header with back button */}
          <div className="mb-6 flex items-center gap-4 animate-slide-in-left">
            <button
              onClick={() => router.push(`/gamified?curriculum=${curriculum}`)}
              className="flex items-center gap-2 rounded-full border bg-white/70 px-4 py-2 text-sm font-semibold hover:shadow-lg hover-lift transition-all"
            >
              ← Back to Activities
            </button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold gradient-text">
                {subject} Quiz - Grade {grade}
              </h1>
              <p className="text-sm text-foreground/70">Test your knowledge and earn points!</p>
            </div>
          </div>

          {/* Progress Card */}
          <div className="glass-surface rounded-2xl p-6 card-glow mb-6 animate-zoom-in hover-lift">
            <div className="flex items-center justify-between mb-3">
              <div className="text-base font-bold gradient-text">Progress</div>
              <div className="text-base font-bold gradient-text">{Math.round(progress)}%</div>
            </div>
            <div className="h-4 w-full rounded-full bg-white/40 overflow-hidden shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 transition-all duration-500 ease-out relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-slide-in-left" />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Stat label="Level" value={`Lv ${level}`} icon="⭐" />
              <Stat label="Points" value={points} icon="💎" />
              <Stat label="Streak" value={streak} icon="🔥" />
              <Stat label="Accuracy" value={`${Math.round(accuracy)}%`} icon="🎯" />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Question Card */}
            <div className="md:col-span-2">
              <QuestionCard
                q={questions[currentIndex]}
                selectedIndex={selectedIndex}
                revealed={revealed}
                isCorrect={isCorrect}
                onSelect={handleSelectOption}
                onNext={handleNextQuestion}
                isLast={currentIndex + 1 >= questions.length}
                questionNumber={currentIndex + 1}
                totalQuestions={questions.length}
              />
            </div>

            {/* Badges Sidebar */}
            <aside className="animate-slide-in-right">
              <div className="rounded-2xl glass-surface card-glow p-5 hover-lift sticky top-24">
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-xl">🏆</span>
                  <div className="text-base font-bold gradient-text">Achievements</div>
                </div>
                <div className="space-y-3">
                  <Badge name="Fast Learner" unlocked={badges.fast} emoji="⚡" description="3+ streak" />
                  <Badge name="Accuracy Pro" unlocked={badges.accuracy} emoji="🎯" description="80%+ accuracy" />
                  <Badge name="Level Up" unlocked={badges.levelup} emoji="🆙" description="Level 2+" />
                </div>
              </div>
            </aside>
          </div>
        </main>

        {/* Summary Modal */}
        {showSummary && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-zoom-in">
            <div className="w-full max-w-2xl rounded-3xl overflow-hidden bg-white shadow-2xl animate-bounce-in">
              <div className="brand-gradient p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  {[...Array(30)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 rounded-full bg-white animate-sparkle"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                      }}
                    />
                  ))}
                </div>
                <div className="relative z-10">
                  <div className="text-4xl font-bold mb-2 animate-bounce-in">🏁 Quiz Complete!</div>
                  <div className="text-lg text-white/90">Amazing job! Here's your adventure summary.</div>
                </div>
              </div>
              <div className="p-8 space-y-6 bg-gradient-to-br from-white to-gray-50">
                <div className="grid grid-cols-2 gap-4">
                  <SummaryCard label="Points" value={points} icon="💎" color="from-blue-400 to-cyan-400" />
                  <SummaryCard label="Level" value={level} icon="⭐" color="from-yellow-400 to-orange-400" />
                  <SummaryCard label="Accuracy" value={`${Math.round(accuracy)}%`} icon="🎯" color="from-green-400 to-emerald-400" />
                  <SummaryCard label="Best Streak" value={bestStreak} icon="🔥" color="from-red-400 to-pink-400" />
                </div>
                <div>
                  <div className="mb-3 text-sm font-semibold text-foreground/70">Badges Unlocked</div>
                  <div className="flex gap-3">
                    <Badge name="Fast" unlocked={badges.fast} emoji="⚡" small />
                    <Badge name="Accuracy" unlocked={badges.accuracy} emoji="🎯" small />
                    <Badge name="Level Up" unlocked={badges.levelup} emoji="🆙" small />
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <button
                    className="rounded-xl border-2 border-gray-300 px-6 py-3 font-semibold hover:bg-gray-50 hover-lift transition-all"
                    onClick={handleContinueFromSummary}
                  >
                    Continue →
                  </button>
                  <button
                    className="rounded-xl px-6 py-3 font-semibold text-white bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 hover:shadow-xl hover-lift transition-all"
                    onClick={handleRestart}
                  >
                    🏠 Back Home
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Toast Notifications */}
        <div className="fixed top-24 right-6 z-50 flex flex-col gap-2">
          {toasts.map((t, idx) => (
            <div
              key={t.id}
              className="rounded-xl bg-white/95 backdrop-blur-md px-5 py-3 shadow-xl border border-gray-200 animate-slide-in-right hover-lift"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="font-semibold text-gray-800">{t.msg}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Enhanced Components
function Stat({ label, value, icon }: { label: string; value: string | number; icon: string }) {
  return (
    <div className="flex flex-col items-center rounded-xl border bg-gradient-to-br from-white/80 to-white/50 p-4 glass-surface hover-lift glow-on-hover">
      <div className="text-2xl mb-1 animate-float">{icon}</div>
      <div className="text-xs text-foreground/60 font-medium mb-1">{label}</div>
      <div className="text-lg font-bold gradient-text">{value}</div>
    </div>
  )
}

function SummaryCard({ label, value, icon, color }: { label: string; value: string | number; icon: string; color: string }) {
  return (
    <div className={`rounded-2xl bg-gradient-to-br ${color} p-5 text-white hover-lift animate-zoom-in`}>
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-xs font-semibold text-white/90 mb-1">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  )
}

function Badge({ name, unlocked, emoji, description, small = false }: { name: string; unlocked: boolean; emoji: string; description?: string; small?: boolean }) {
  return (
    <div
      className={`rounded-xl border-2 p-4 text-center transition-all hover-lift ${
        unlocked ? `glass-surface ring-2 ring-teal-400 animate-pulse-glow bg-gradient-to-br from-teal-50 to-blue-50` : "opacity-40 bg-white/50"
      } ${small ? "px-3 py-2" : ""}`}
      title={name}
    >
      <div className={`text-3xl mb-2 ${unlocked ? "animate-bounce-in" : ""}`}>{emoji}</div>
      <div className={`font-bold ${unlocked ? "gradient-text" : "text-foreground/50"} ${small ? "text-xs" : "text-sm"}`}>{name}</div>
      {description && unlocked && <div className="text-xs text-foreground/60 mt-1">{description}</div>}
    </div>
  )
}

function QuestionCard({
  q,
  selectedIndex,
  revealed,
  isCorrect,
  onSelect,
  onNext,
  isLast,
  questionNumber,
  totalQuestions,
}: {
  q: Question
  selectedIndex: number | null
  revealed: boolean
  isCorrect: boolean
  onSelect: (i: number) => void
  onNext: () => void
  isLast: boolean
  questionNumber: number
  totalQuestions: number
}) {
  if (!q) return null

  return (
    <div className="relative mx-auto w-full overflow-hidden rounded-3xl border-0 bg-white/80 backdrop-blur-xl p-1 shadow-2xl glass-surface card-glow animate-zoom-in">
      <div className="pointer-events-none absolute -inset-1 rounded-[1.6rem] opacity-60 blur-xl brand-gradient animate-pulse-glow" />
      
      <div className="relative p-8 bg-white/90 rounded-[1.4rem]">
        {/* Question Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="text-4xl animate-float">🧩</div>
            <div>
              <div className="text-sm font-semibold text-foreground/60 mb-1">
                Question {questionNumber} of {totalQuestions}
              </div>
              <div className="text-xl font-bold text-gray-800 leading-tight">{q.prompt}</div>
            </div>
          </div>
        </div>

        {/* Options */}
        <div className="grid gap-4 mb-6">
          {q.options.map((opt, i) => {
            const letter = String.fromCharCode(65 + i)
            const chosen = selectedIndex === i
            const correct = revealed && i === q.correctIndex
            const wrong = revealed && chosen && !correct

            return (
              <button
                key={i}
                onClick={() => onSelect(i)}
                disabled={revealed}
                className={`group flex w-full items-center justify-start gap-4 rounded-2xl border-2 px-5 py-4 text-left transition-all duration-300 hover-lift ${
                  chosen && !revealed ? "ring-4 ring-teal-400 bg-teal-50 scale-105" : "bg-white/80 hover:bg-white"
                } ${correct ? "bg-gradient-to-r from-green-100 to-emerald-100 border-green-400 shadow-lg animate-zoom-in" : ""} ${
                  wrong ? "bg-gradient-to-r from-red-100 to-pink-100 border-red-400 animate-shake" : ""
                } ${revealed && !chosen && !correct ? "opacity-60" : ""}`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 text-base font-bold transition-all ${
                    correct
                      ? "bg-gradient-to-br from-green-500 to-emerald-600 text-white border-green-600 shadow-lg scale-110"
                      : wrong
                      ? "bg-gradient-to-br from-red-500 to-pink-600 text-white border-red-600 animate-shake"
                      : chosen
                      ? "bg-gradient-to-br from-teal-500 to-cyan-500 text-white border-teal-600"
                      : "bg-white border-gray-300 text-gray-700 group-hover:border-teal-400"
                  }`}
                >
                  {letter}
                </span>
                <span className={`flex-1 text-base font-medium ${correct ? "text-green-800" : wrong ? "text-red-800" : "text-gray-800"}`}>
                  {opt}
                </span>
                {revealed && (
                  <span className="text-2xl">
                    {correct ? "✅" : wrong ? "❌" : correct && !chosen ? "✓" : ""}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Answer Feedback */}
        {revealed && (
          <div className="space-y-4 animate-zoom-in">
            <div
              className={`rounded-2xl px-6 py-4 text-base font-bold ${
                isCorrect
                  ? "bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-2 border-green-400"
                  : "bg-gradient-to-r from-red-100 to-pink-100 text-red-800 border-2 border-red-400"
              }`}
            >
              {isCorrect ? (
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎉</span>
                  <span>Perfect! You got it right!</span>
                </div>
              ) : (
                <div>
                  The correct answer is <strong>{String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}</strong>
                </div>
              )}
            </div>
            {!isCorrect && q.explanation && (
              <div className="rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 p-4 border border-blue-200">
                <div className="flex items-start gap-2">
                  <span className="text-xl">💡</span>
                  <div>
                    <div className="text-sm font-semibold text-blue-900 mb-1">Explanation:</div>
                    <div className="text-sm text-blue-800">{q.explanation}</div>
                  </div>
                </div>
              </div>
            )}
            <div className="flex justify-end pt-2">
              <button
                onClick={onNext}
                className="rounded-xl px-8 py-3 font-bold text-white bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 hover:shadow-2xl hover-lift transition-all text-base animate-zoom-in"
              >
                {isLast ? "🏁 Finish Quiz" : "Next Question →"}
              </button>
            </div>
          </div>
        )}

        {selectedIndex !== null && !revealed && (
          <div className="text-center py-4">
            <div className="inline-flex items-center gap-2 text-sm text-foreground/70">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-teal-500"></div>
              Checking your answer...
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

