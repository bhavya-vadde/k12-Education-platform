"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Target, TrendingUp } from "lucide-react"
import Navigation from "@/components/navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 via-white to-purple-50 text-gray-800">
      {/* Navbar */}
      <Navigation />

      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold text-gray-900"
        >
          Welcome to Your Learning Journey 🚀
        </motion.h2>
        <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
          Interactive online classes for K-12 students with expert teachers.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-2xl shadow-lg hover:shadow-xl"
        >
          Enroll Now
        </motion.button>
      </section>

      {/* Glassmorphism Course Cards */}
      <section id="courses" className="grid md:grid-cols-3 gap-8 px-6 py-16">
        {["Math", "Science", "English"].map((course, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl shadow-xl bg-white/30 backdrop-blur-md border border-white/40"
          >
            <h3 className="text-xl font-semibold">{course}</h3>
            <p className="mt-2 text-gray-600">
              Learn {course} with engaging lessons and fun challenges.
            </p>
            <button className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-xl shadow-md hover:shadow-lg">
              Explore
            </button>
          </motion.div>
        ))}
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-20 bg-gradient-to-r from-blue-100 via-white to-purple-100">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl font-bold text-center mb-10"
        >
          Why Choose Us?
        </motion.h3>
        <div className="grid md:grid-cols-3 gap-8">
          {["Live Classes", "Expert Teachers", "Gamified Learning"].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-6 bg-white/40 backdrop-blur-lg rounded-2xl shadow-lg text-center"
            >
              <h4 className="text-xl font-semibold">{f}</h4>
              <p className="mt-2 text-gray-600">
                Experience {f.toLowerCase()} designed for students.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Progress Overview (Merged from your ProgressPage) */}
      <section className="py-20 bg-white/50 backdrop-blur-lg">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold mb-4">Your Learning Progress</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Track your achievements, monitor your growth, and celebrate your learning milestones
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center shadow-xl">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="font-poppins">Achievement Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Monitor badges earned, milestones reached, and skills mastered across all subjects
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center shadow-xl">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="font-poppins">Performance Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Detailed insights into learning patterns, strengths, and areas for improvement
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center shadow-xl">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="font-poppins">Goal Setting</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Set personal learning goals and track progress toward achieving them
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="gradient-primary text-primary-foreground">
              Get Notified When Available
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6 mt-10 rounded-t-2xl">
        <p>&copy; {new Date().getFullYear()} K12 Academy. All rights reserved.</p>
      </footer>
    </div>
  )
}

