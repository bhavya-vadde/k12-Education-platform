"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Clock, Star, ArrowLeft } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"

const subjects = [
  {
    name: "English Language",
    lessons: 65,
    duration: "18 months",
    difficulty: "Advanced",
    description: "GCSE English Language with exam preparation",
    color: "bg-blue-100 text-blue-800",
  },
  {
    name: "English Literature",
    lessons: 60,
    duration: "18 months",
    difficulty: "Advanced",
    description: "GCSE English Literature with text analysis",
    color: "bg-blue-100 text-blue-800",
  },
  {
    name: "Mathematics",
    lessons: 70,
    duration: "18 months",
    difficulty: "Advanced",
    description: "GCSE Mathematics with problem solving",
    color: "bg-green-100 text-green-800",
  },
  {
    name: "Science",
    lessons: 80,
    duration: "18 months",
    difficulty: "Advanced",
    description: "Combined Science or separate Biology, Chemistry, Physics",
    color: "bg-purple-100 text-purple-800",
  },
  {
    name: "History",
    lessons: 50,
    duration: "15 months",
    difficulty: "Advanced",
    description: "GCSE History with source work and essays",
    color: "bg-amber-100 text-amber-800",
  },
  {
    name: "Geography",
    lessons: 50,
    duration: "15 months",
    difficulty: "Advanced",
    description: "GCSE Geography with fieldwork and case studies",
    color: "bg-teal-100 text-teal-800",
  },
  {
    name: "Modern Languages",
    lessons: 55,
    duration: "18 months",
    difficulty: "Advanced",
    description: "GCSE French, German or Spanish",
    color: "bg-cyan-100 text-cyan-800",
  },
  {
    name: "Art & Design",
    lessons: 45,
    duration: "15 months",
    difficulty: "Advanced",
    description: "GCSE Art with portfolio development",
    color: "bg-pink-100 text-pink-800",
  },
  {
    name: "Computing",
    lessons: 45,
    duration: "15 months",
    difficulty: "Advanced",
    description: "GCSE Computer Science with programming",
    color: "bg-indigo-100 text-indigo-800",
  },
  {
    name: "Physical Education",
    lessons: 40,
    duration: "15 months",
    difficulty: "Advanced",
    description: "GCSE PE with practical and theory components",
    color: "bg-emerald-100 text-emerald-800",
  },
  {
    name: "Citizenship",
    lessons: 35,
    duration: "12 months",
    difficulty: "Advanced",
    description: "GCSE Citizenship Studies",
    color: "bg-red-100 text-red-800",
  },
  {
    name: "Design & Technology",
    lessons: 45,
    duration: "15 months",
    difficulty: "Advanced",
    description: "GCSE Design & Technology with NEA project",
    color: "bg-orange-100 text-orange-800",
  },
]

export default function KS4Page() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-500 to-indigo-700 text-white py-16">
        <div className="container mx-auto px-4">
          <Link
            href="/programs"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Programs
          </Link>

          <div className="flex flex-col items-center text-center">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6 text-white">Key Stage 4 (GCSE)</h1>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-white/90">
              GCSE preparation and qualifications for ages 14-16. Intensive exam preparation with comprehensive coverage
              of all GCSE subjects and assessment requirements.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Ages 14-16</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">12 GCSE Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Advanced Level</Badge>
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
                    <div className="p-2 rounded-lg bg-gradient-to-r from-indigo-400 to-indigo-600">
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

                  <Button className="w-full bg-gradient-to-r from-indigo-500 to-indigo-600 text-white hover:from-indigo-600 hover:to-indigo-700 group">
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
