"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trophy, Play, ChevronRight, Flag } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"
import { useState } from "react"

// US Grade data with unique colors and gradients for each grade
const usGradeData = [
  {
    title: "Grades 1-2",
    ages: "Ages 6-8",
    description: "Basic literacy and numeracy development",
    subjects: ["English", "Math", "Science", "Social Studies", "Art", "Music", "Physical Education", "Computer Basics"],
    subjectCount: 8,
    gradient: "from-blue-400 to-blue-600",
    buttonColor: "bg-blue-700 hover:bg-blue-800",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    slug: "1-2",
  },
  {
    title: "Grades 3-5",
    ages: "Ages 8-11",
    description: "Core academic skills and digital literacy",
    subjects: ["English", "Math", "Science", "Social Studies", "Art", "Music", "Physical Education", "Technology"],
    subjectCount: 8,
    gradient: "from-green-400 to-green-600",
    buttonColor: "bg-green-700 hover:bg-green-800",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    slug: "3-5",
  },
  {
    title: "Grades 6-8",
    ages: "Ages 11-14",
    description: "Middle school comprehensive curriculum",
    subjects: [
      "English",
      "Math",
      "Science",
      "Social Studies",
      "World Languages",
      "Art",
      "Music",
      "Physical Education",
      "Technology",
      "Health",
    ],
    subjectCount: 10,
    gradient: "from-purple-400 to-purple-600",
    buttonColor: "bg-purple-700 hover:bg-purple-800",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    slug: "6-8",
  },
  {
    title: "Grades 9-10",
    ages: "Ages 14-16",
    description: "High school foundation with electives",
    subjects: [
      "English",
      "Math",
      "Science",
      "Social Studies",
      "World Languages",
      "Art",
      "Music",
      "Physical Education",
      "Technology",
      "Career Prep",
    ],
    subjectCount: 10,
    gradient: "from-orange-400 to-orange-600",
    buttonColor: "bg-orange-700 hover:bg-orange-800",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    slug: "9-10",
  },
  {
    title: "Grades 11-12",
    ages: "Ages 16-18",
    description: "Advanced placement and college preparation",
    subjects: [
      "English",
      "Math",
      "Science",
      "Social Studies",
      "World Languages",
      "Art",
      "Music",
      "Physical Education",
      "AP Courses",
      "College Prep",
    ],
    subjectCount: 10,
    gradient: "from-red-400 to-red-600",
    buttonColor: "bg-red-700 hover:bg-red-800",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    slug: "11-12",
  },
]

// UK curriculum data with Key Stages
const ukGradeData = [
  {
    title: "Key Stage 1",
    ages: "Ages 5-7",
    description: "Foundation learning in core subjects",
    subjects: [
      "English",
      "Mathematics",
      "Science",
      "Art & Design",
      "Computing",
      "Design & Technology",
      "Geography",
      "History",
      "Music",
      "PE",
    ],
    subjectCount: 10,
    gradient: "from-blue-400 to-blue-600",
    buttonColor: "bg-blue-700 hover:bg-blue-800",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    slug: "ks1",
  },
  {
    title: "Key Stage 2",
    ages: "Ages 7-11",
    description: "Building on foundation skills",
    subjects: [
      "English",
      "Mathematics",
      "Science",
      "Art & Design",
      "Computing",
      "Design & Technology",
      "Geography",
      "History",
      "Languages",
      "Music",
      "PE",
    ],
    subjectCount: 11,
    gradient: "from-green-400 to-green-600",
    buttonColor: "bg-green-700 hover:bg-green-800",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    slug: "ks2",
  },
  {
    title: "Key Stage 3",
    ages: "Ages 11-14",
    description: "Secondary education foundation",
    subjects: [
      "English",
      "Mathematics",
      "Science",
      "Art & Design",
      "Citizenship",
      "Computing",
      "Design & Technology",
      "Geography",
      "History",
      "Languages",
      "Music",
      "PE",
    ],
    subjectCount: 12,
    gradient: "from-purple-400 to-purple-600",
    buttonColor: "bg-purple-700 hover:bg-purple-800",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    slug: "ks3",
  },
  {
    title: "Key Stage 4 (GCSE)",
    ages: "Ages 14-16",
    description: "GCSE preparation and qualifications",
    subjects: [
      "English Language",
      "English Literature",
      "Mathematics",
      "Science",
      "History",
      "Geography",
      "Modern Languages",
      "Art & Design",
      "Computing",
      "PE",
      "Citizenship",
      "Design & Technology",
    ],
    subjectCount: 12,
    gradient: "from-orange-400 to-orange-600",
    buttonColor: "bg-orange-700 hover:bg-orange-800",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    slug: "ks4",
  },
  {
    title: "Key Stage 5 (A-Levels)",
    ages: "Ages 16-18",
    description: "Advanced level qualifications",
    subjects: [
      "English Literature",
      "Mathematics",
      "Further Mathematics",
      "Sciences",
      "History",
      "Geography",
      "Modern Languages",
      "Art & Design",
      "Computing",
      "Economics",
      "Psychology",
      "Philosophy",
    ],
    subjectCount: 12,
    gradient: "from-red-400 to-red-600",
    buttonColor: "bg-red-700 hover:bg-red-800",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    slug: "ks5",
  },
]

export default function ProgramsPage() {
  const [selectedCurriculum, setSelectedCurriculum] = useState<"us" | "uk">("us")
  const currentData = selectedCurriculum === "us" ? usGradeData : ukGradeData

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 text-white py-16">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6 text-white">Programs by Grade</h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-white">
            Explore our comprehensive curriculum designed for each grade level with engaging content and personalized
            learning paths.
          </p>

          <div className="flex gap-4 mb-8">
            <Button
              onClick={() => setSelectedCurriculum("us")}
              variant={selectedCurriculum === "us" ? "default" : "outline"}
              className={`${selectedCurriculum === "us" ? "bg-white text-blue-600 hover:bg-gray-100 border-white" : "border-white text-white hover:bg-white/10 bg-transparent"}`}
            >
              <Flag className="mr-2 h-4 w-4" />
              US Curriculum
            </Button>
            <Button
              onClick={() => setSelectedCurriculum("uk")}
              variant={selectedCurriculum === "uk" ? "default" : "outline"}
              className={`${selectedCurriculum === "uk" ? "bg-white text-blue-600 hover:bg-gray-100 border-white" : "border-white text-white hover:bg-white/10 bg-transparent"}`}
            >
              <Flag className="mr-2 h-4 w-4" />
              UK Curriculum
            </Button>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentData.map((grade, index) => (
              <Card
                key={index}
                className={`hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${grade.bgColor} ${grade.borderColor} border-2`}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${grade.gradient}`}>
                      <Trophy className="h-6 w-6 text-white" />
                    </div>
                    <Badge variant="secondary" className="bg-white/80">
                      {grade.subjectCount} subjects
                    </Badge>
                  </div>
                  <CardTitle className="font-poppins text-xl text-gray-900">{grade.title}</CardTitle>
                  <CardDescription className="text-sm text-gray-600">{grade.ages}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-700">{grade.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {grade.subjects.slice(0, 4).map((subject, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs bg-white/50 text-gray-700">
                        {subject}
                      </Badge>
                    ))}
                    {grade.subjects.length > 4 && (
                      <Badge variant="outline" className="text-xs text-gray-600 bg-white/50">
                        +{grade.subjects.length - 4} more
                      </Badge>
                    )}
                  </div>

                  <Link href={`/programs/${selectedCurriculum === "us" ? "grade-" : ""}${grade.slug}`}>
                    <Button className={`w-full ${grade.buttonColor} text-white group transition-colors`}>
                      <Play className="mr-2 h-4 w-4" />
                      Explore Subjects
                      <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Motivational Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <h2 className="font-poppins text-3xl font-bold mb-6 text-gray-900">Empowering Every Student's Journey</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            Our platform adapts to each student's unique learning style, providing personalized pathways that build
            confidence and foster academic excellence. From foundational skills to advanced concepts, we're here to
            support every step of your educational journey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-poppins font-semibold mb-2 text-gray-900">Achievement Focused</h3>
              <p className="text-sm text-gray-600">
                Celebrate progress with badges, certificates, and milestone rewards
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-poppins font-semibold mb-2 text-gray-900">Interactive Learning</h3>
              <p className="text-sm text-gray-600">Engaging activities, simulations, and hands-on projects</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChevronRight className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-poppins font-semibold mb-2 text-gray-900">Future Ready</h3>
              <p className="text-sm text-gray-600">Preparing students for tomorrow's challenges and opportunities</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
