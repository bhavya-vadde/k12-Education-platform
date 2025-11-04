"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Clock, Star, ArrowLeft } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"

const subjects = [
  {
    name: "English Literature",
    lessons: 75,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level English Literature with critical analysis",
    color: "bg-blue-100 text-blue-800",
  },
  {
    name: "Mathematics",
    lessons: 80,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level Mathematics with pure and applied modules",
    color: "bg-green-100 text-green-800",
  },
  {
    name: "Further Mathematics",
    lessons: 85,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level Further Mathematics for advanced students",
    color: "bg-green-100 text-green-800",
  },
  {
    name: "Sciences",
    lessons: 90,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level Biology, Chemistry or Physics",
    color: "bg-purple-100 text-purple-800",
  },
  {
    name: "History",
    lessons: 70,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level History with independent research",
    color: "bg-amber-100 text-amber-800",
  },
  {
    name: "Geography",
    lessons: 70,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level Geography with fieldwork investigation",
    color: "bg-teal-100 text-teal-800",
  },
  {
    name: "Modern Languages",
    lessons: 75,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level French, German or Spanish",
    color: "bg-cyan-100 text-cyan-800",
  },
  {
    name: "Art & Design",
    lessons: 65,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level Art with personal investigation",
    color: "bg-pink-100 text-pink-800",
  },
  {
    name: "Computing",
    lessons: 70,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level Computer Science with major project",
    color: "bg-indigo-100 text-indigo-800",
  },
  {
    name: "Economics",
    lessons: 65,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level Economics with real-world applications",
    color: "bg-yellow-100 text-yellow-800",
  },
  {
    name: "Psychology",
    lessons: 65,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level Psychology with research methods",
    color: "bg-violet-100 text-violet-800",
  },
  {
    name: "Philosophy",
    lessons: 60,
    duration: "24 months",
    difficulty: "Expert",
    description: "A-Level Philosophy with ethical reasoning",
    color: "bg-slate-100 text-slate-800",
  },
]

export default function KS5Page() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-violet-500 to-violet-700 text-white py-16">
        <div className="container mx-auto px-4">
          <Link
            href="/programs"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Programs
          </Link>

          <div className="flex flex-col items-center text-center">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6 text-white">Key Stage 5 (A-Levels)</h1>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-white/90">
              Advanced level qualifications for ages 16-18. University preparation with in-depth subject study,
              independent research, and critical thinking development.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Ages 16-18</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">12 A-Level Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Expert Level</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-violet-400 to-violet-600">
                      <BookOpen className="h-5 w-5 text-white" />
                    </div>
                    <Badge className={subject.color}>{subject.difficulty}</Badge>
                  </div>
                  <CardTitle className="font-poppins text-lg text-gray-900">{subject.name}</CardTitle>
                  <CardDescription className="text-sm text-gray-600">{subject.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center">
                      <BookOpen className="mr-1 h-4 w-4" />
                      {subject.lessons} lessons
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-1 h-4 w-4" />
                      {subject.duration}
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-violet-500 to-violet-600 text-white hover:from-violet-600 hover:to-violet-700 group">
                    <Star className="mr-2 h-4 w-4" />
                    Start Learning
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
