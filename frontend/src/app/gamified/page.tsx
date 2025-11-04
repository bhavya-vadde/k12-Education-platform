"use client"

import React, { useState } from "react"
import Navigation from "@/components/navigation"

const SUBJECTS = ["Math", "Science", "English"] as const

type Subject = typeof SUBJECTS[number]
type Curriculum = "US" | "UK" | null

interface Group {
  id: string
  title: string
  subtitle: string
  rep: string
}

export default function GamifiedActivitiesPage() {
  const [curriculum, setCurriculum] = useState<Curriculum>(null)
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null)

  function getGroups(cur: Curriculum): Group[] {
    if (cur === "US") {
      return [
        { id: "k2", title: "Grades K-2", subtitle: "Early Learning", rep: "1" },
        { id: "3-6", title: "Grades 3-6", subtitle: "Elementary", rep: "4" },
        { id: "7-9", title: "Grades 7-9", subtitle: "Middle School", rep: "8" },
        { id: "10-12", title: "Grades 10-12", subtitle: "High School", rep: "11" },
      ]
    }
    return [
      { id: "yr1-2", title: "Years 1-2", subtitle: "Early Learning", rep: "1" },
      { id: "yr3-6", title: "Years 3-6", subtitle: "Primary", rep: "4" },
      { id: "yr7-9", title: "Years 7-9", subtitle: "Secondary", rep: "8" },
      { id: "yr10-11", title: "Years 10-11", subtitle: "GCSE Prep", rep: "11" },
    ]
  }

  function startQuizFor(grade: string, subject: Subject) {
    window.location.href = `/gamified/quiz?grade=${grade}&subject=${subject}&curriculum=${curriculum || "US"}`
  }

  function curriculumButtonClass(active: boolean) {
    return `rounded-2xl p-5 text-center text-lg font-bold glass-surface card-glow transition-all duration-300 cursor-pointer hover-lift ${
      active ? "ring-4 ring-teal-400 scale-105 bg-gradient-to-br from-teal-50 to-blue-50" : "hover:shadow-2xl hover:shadow-teal-300/30"
    }`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-500/10 to-blue-50 relative overflow-hidden">
      <Navigation />
      
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 15 + 10}px`,
              height: `${Math.random() * 15 + 10}px`,
              background: `linear-gradient(135deg, #10b981, #14b8a6, #0ea5e9)`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 4 + 3}s`,
            }}
          />
        ))}
      </div>

      <div className="p-6 pt-24 relative z-10">
        <header className="mx-auto max-w-5xl mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4 animate-slide-in-left">
              <div className="text-5xl animate-float">✨</div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold gradient-text mb-2">Smart Quiz Academy</div>
                <div className="text-base text-foreground/70">Choose your curriculum and grade level to start learning!</div>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-3 animate-slide-in-right">
              <span className="rounded-full border-2 border-teal-400 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700 animate-pulse-glow">
                🎮 Gamified Learning
              </span>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-5xl">
          {/* Curriculum Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <button
              onClick={() => {
                setCurriculum("US")
                setExpandedGroup(null)
              }}
              className={curriculumButtonClass(curriculum === "US")}
            >
              <div className="text-3xl mb-2 animate-float">🇺🇸</div>
              <div className="text-xl font-bold">US Curriculum</div>
              <div className="text-sm text-foreground/60 mt-1">American Education System</div>
            </button>
            <button
              onClick={() => {
                setCurriculum("UK")
                setExpandedGroup(null)
              }}
              className={curriculumButtonClass(curriculum === "UK")}
            >
              <div className="text-3xl mb-2 animate-float">🇬🇧</div>
              <div className="text-xl font-bold">UK Curriculum</div>
              <div className="text-sm text-foreground/60 mt-1">British Education System</div>
            </button>
          </div>

          {/* Grade Groups */}
          {curriculum && (
            <section className="animate-zoom-in">
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 mb-6">
                {getGroups(curriculum).map((grp, idx) => (
                  <div
                    key={grp.id}
                    className="relative overflow-hidden rounded-3xl p-6 text-center text-white card-glow brand-gradient hover-lift animate-bounce-in"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
                    <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-3xl animate-float">
                        ✨
                      </div>
                      <div className="text-xl font-bold">{grp.title}</div>
                      <div className="text-sm text-white/90">{grp.subtitle}</div>
                      <div className="mt-3 flex w-full justify-center">
                        <button
                          onClick={() => {
                            setExpandedGroup(expandedGroup === grp.id ? null : grp.id)
                          }}
                          className="rounded-2xl bg-white/95 px-6 py-3 text-sm font-bold text-teal-700 hover:scale-110 transition-transform shadow-lg hover:shadow-xl glow-on-hover"
                        >
                          {expandedGroup === grp.id ? "▼ Hide Subjects" : "▶ Start Learning"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Subject Selection */}
              {expandedGroup && (
                <div className="mt-6 rounded-3xl border-2 border-teal-200 bg-white/90 backdrop-blur-xl p-6 shadow-2xl glass-surface animate-slide-in-right">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <div className="text-xl font-bold gradient-text mb-1">
                        🎯 Select Subject — {getGroups(curriculum).find((g) => g.id === expandedGroup)?.title}
                      </div>
                      <div className="text-sm text-foreground/60">Choose a subject to begin your quiz adventure</div>
                    </div>
                    <button
                      onClick={() => setExpandedGroup(null)}
                      className="rounded-full border-2 border-gray-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-gray-50 hover-lift transition-all"
                    >
                      ✕ Close
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {SUBJECTS.map((s, idx) => {
                      const icons: Record<Subject, string> = {
                        Math: "🔢",
                        Science: "🔬",
                        English: "📚",
                      }
                      const colors: Record<Subject, string> = {
                        Math: "from-blue-500 via-cyan-500 to-teal-500",
                        Science: "from-green-500 via-emerald-500 to-teal-500",
                        English: "from-purple-500 via-pink-500 to-red-500",
                      }
                      return (
                        <button
                          key={s}
                          onClick={() => {
                            const grp = getGroups(curriculum).find((g) => g.id === expandedGroup)
                            const gradeToUse = grp ? grp.rep : "5"
                            startQuizFor(gradeToUse, s)
                          }}
                          className={`rounded-2xl bg-gradient-to-r ${colors[s]} px-6 py-6 text-white font-bold text-lg hover:scale-110 transition-all duration-300 hover-lift shadow-xl glow-on-hover animate-zoom-in`}
                          style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                          <div className="text-4xl mb-2 animate-float">{icons[s]}</div>
                          <div>{s}</div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </section>
          )}

          {!curriculum && (
            <div className="text-center py-16 animate-zoom-in">
              <div className="text-6xl mb-4 animate-float">🎓</div>
              <div className="text-xl font-semibold text-foreground/70 mb-2">Choose Your Curriculum</div>
              <div className="text-sm text-foreground/50">Select US or UK curriculum to get started!</div>
            </div>
          )}

          <div className="h-24" />
        </main>
      </div>
    </div>
  )
}
