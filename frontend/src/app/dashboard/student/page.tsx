"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { BookOpen, Clock, Award, FileText, Play, TrendingUp } from "lucide-react"
import Link from "next/link"
import Navigation from "@/components/navigation"

export default function StudentDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check authentication
    const userData = localStorage.getItem('user')
    const token = localStorage.getItem('sessionToken')
    
    if (!userData || !token) {
      router.push('/login/student')
      return
    }

    try {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role !== 'student') {
        router.push(`/dashboard/${parsedUser.role}`)
        return
      }
      setUser(parsedUser)
    } catch (e) {
      console.error('Error parsing user data:', e)
      router.push('/login/student')
    } finally {
      setLoading(false)
    }
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  // Mock data - replace with actual API calls later
  const stats = {
    coursesEnrolled: 8,
    completed: 3,
    assignmentsDue: 5,
    averageScore: 87
  }

  const courses = [
    { id: 1, name: "Mathematics Grade 5", progress: 65, instructor: "Ms. Johnson" },
    { id: 2, name: "Science Fundamentals", progress: 40, instructor: "Mr. Smith" },
    { id: 3, name: "English Literature", progress: 80, instructor: "Ms. Brown" },
  ]

  const assignments = [
    { id: 1, title: "Math Homework Chapter 5", dueDate: "2025-01-15", subject: "Mathematics" },
    { id: 2, title: "Science Project", dueDate: "2025-01-18", subject: "Science" },
    { id: 3, title: "Essay Assignment", dueDate: "2025-01-20", subject: "English" },
  ]

  const videos = [
    { id: 1, title: "Introduction to Fractions", progress: 45, duration: "12:30" },
    { id: 2, title: "Photosynthesis Explained", progress: 30, duration: "15:20" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-white">
      <Navigation />
      <div className="pt-16 container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-gray-600">
            {user.grade ? `Grade ${user.grade}` : "Student"} • Continue your learning journey
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
            <div className="flex items-center justify-between mb-2">
              <BookOpen className="h-8 w-8 text-blue-500" />
              <span className="text-3xl font-bold text-blue-600">{stats.coursesEnrolled}</span>
            </div>
            <p className="text-gray-600 text-sm">Courses Enrolled</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-green-100">
            <div className="flex items-center justify-between mb-2">
              <Award className="h-8 w-8 text-green-500" />
              <span className="text-3xl font-bold text-green-600">{stats.completed}</span>
            </div>
            <p className="text-gray-600 text-sm">Completed</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-orange-100">
            <div className="flex items-center justify-between mb-2">
              <FileText className="h-8 w-8 text-orange-500" />
              <span className="text-3xl font-bold text-orange-600">{stats.assignmentsDue}</span>
            </div>
            <p className="text-gray-600 text-sm">Assignments Due</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-purple-100">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="h-8 w-8 text-purple-500" />
              <span className="text-3xl font-bold text-purple-600">{stats.averageScore}%</span>
            </div>
            <p className="text-gray-600 text-sm">Average Score</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* My Courses */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">My Courses</h2>
              <Link href="/programs" className="text-blue-500 hover:text-blue-600 text-sm">
                View All →
              </Link>
            </div>
            <div className="space-y-4">
              {courses.map((course) => (
                <div key={course.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-800">{course.name}</h3>
                    <span className="text-sm text-gray-500">{course.progress}%</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Instructor: {course.instructor}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-400 to-green-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Assignments */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Upcoming Assignments</h2>
            </div>
            <div className="space-y-4">
              {assignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800">{assignment.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{assignment.subject}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mt-2">
                    <Clock className="h-4 w-4 mr-1" />
                    Due: {new Date(assignment.dueDate).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Continue Watching */}
        <div className="mt-8 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Continue Watching</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {videos.map((video) => (
              <div
                key={video.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer"
              >
                <div className="flex items-center mb-2">
                  <Play className="h-5 w-5 text-blue-500 mr-2" />
                  <h3 className="font-semibold text-gray-800">{video.title}</h3>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className="bg-gradient-to-r from-blue-400 to-green-400 h-2 rounded-full"
                    style={{ width: `${video.progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{video.progress}% completed</span>
                  <span>{video.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

