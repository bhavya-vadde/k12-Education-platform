"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"

// Color tokens (CSS variables can be placed in global.css or Tailwind config)
const colors = {
  primaryBlue: "#0B67B2",
  accentBlue: "#3E9BE8",
  lightGreen: "#7ED957",
  softGreen: "#A9E38B",
  gradient: "bg-gradient-to-r from-[#0B67B2] via-[#3E9BE8] to-[#7ED957]",
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F2F6F9] text-[#0F1724]">
      {/* Header */}
      <header className="w-full shadow-sm bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold text-[#0B67B2]">K12 Hybrid</h1>
          <nav className="hidden md:flex gap-6 text-base font-medium">
            <a href="#" className="hover:text-[#0B67B2]">
              Home
            </a>
            <a href="#programs" className="hover:text-[#0B67B2]">
              Programs
            </a>
            <a href="#teachers" className="hover:text-[#0B67B2]">
              For Teachers
            </a>
            <a href="#pricing" className="hover:text-[#0B67B2]">
              Pricing
            </a>
            <a href="#help" className="hover:text-[#0B67B2]">
              Help
            </a>
          </nav>
          <Button className={`${colors.gradient} text-white px-5 py-2 rounded-xl`}>Get Started</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`${colors.gradient} text-white py-20`}>
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Global K-12 Hybrid Learning Platform
          </motion.h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Gamified, AI-personalized, teacher-powered, and dual curriculum mapped (UK + US). Starting from Grade 1 to
            12.
          </p>
          <Button className="px-6 py-3 rounded-2xl font-semibold shadow-md bg-white text-[#0B67B2] hover:bg-[#E6EEF8]">
            Explore Programs
          </Button>
        </div>
      </section>

      {/* Programs Grid */}
      <section id="programs" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-10 text-[#0B67B2]">Programs by Grade</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {["Grades 1-2", "Grades 3-5", "Grades 6-8", "Grades 9-10", "Grades 11-12"].map((grade, idx) => (
              <Card key={idx} className="shadow-md rounded-2xl hover:shadow-lg transition">
                <CardContent className="p-6 text-center">
                  <h4 className="text-xl font-semibold mb-2 text-[#0B67B2]">{grade}</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Curriculum aligned lessons, interactive modules, and AI-guided practice.
                  </p>
                  <Button className={`${colors.gradient} text-white px-4 py-2 rounded-xl`}>View Lessons</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B67B2] text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">© 2025 K12 Hybrid Learning. All rights reserved.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline">
              Terms of Service
            </a>
            <a href="#" className="hover:underline">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
