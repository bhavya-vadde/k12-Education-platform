"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Users, GraduationCap, FileText, Clock, Plus, CheckCircle, MessageSquare } from "lucide-react"
import Link from "next/link"
import Navigation from "@/components/navigation"

export default function TeacherDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check authentication
    const userData = localStorage.getItem('user')
    const token = localStorage.getItem('sessionToken')
    
    if (!userData || !token) {
      router.push('/login/teacher')
      return
    }

    try {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role !== 'teacher') {
        router.push(`/dashboard/${parsedUser.role}`)
        return
      }
      setUser(parsedUser)
    } catch (e) {
      console.error('Error parsing user data:', e)
      router.push('/login/teacher')
    } finally {
      setLoading(false)
    }
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  // Mock data - replace with actual API calls later
  const stats = {
    totalStudents: 45,
    activeClasses: 6,
    assignments: 12,
    pendingReviews: 8
  }

  const classes = [
    { id: 1, name: "Mathematics Grade 5", students: 25, schedule: "Mon, Wed, Fri 9:00 AM" },
    { id: 2, name: "Advanced Science", students: 20, schedule: "Tue, Thu 10:00 AM" },
  ]

  const submissions = [
    { id: 1, studentName: "John Doe", assignment: "Math Homework Chapter 5", submitted: "2 hours ago", status: "pending" },
    { id: 2, studentName: "Jane Smith", assignment: "Science Project", submitted: "1 day ago", status: "pending" },
    { id: 3, studentName: "Bob Johnson", assignment: "Essay Assignment", submitted: "3 days ago", status: "graded" },
  ]

  const schedule = [
    { time: "9:00 AM", subject: "Mathematics Grade 5", room: "Room 101" },
    { time: "11:00 AM", subject: "Advanced Science", room: "Room 203" },
    { time: "2:00 PM", subject: "Mathematics Grade 5", room: "Room 101" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-white">
      <Navigation />
      <div className="pt-16 container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome, {user.name}! 🧑‍🏫
          </h1>
          <p className="text-gray-600">
            Manage your classes, create content, and support student learning
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-8 w-8 text-blue-500" />
              <span className="text-3xl font-bold text-blue-600">{stats.totalStudents}</span>
            </div>
            <p className="text-gray-600 text-sm">Total Students</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-purple-100">
            <div className="flex items-center justify-between mb-2">
              <GraduationCap className="h-8 w-8 text-purple-500" />
              <span className="text-3xl font-bold text-purple-600">{stats.activeClasses}</span>
            </div>
            <p className="text-gray-600 text-sm">Active Classes</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-green-100">
            <div className="flex items-center justify-between mb-2">
              <FileText className="h-8 w-8 text-green-500" />
              <span className="text-3xl font-bold text-green-600">{stats.assignments}</span>
            </div>
            <p className="text-gray-600 text-sm">Assignments</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-orange-100">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="h-8 w-8 text-orange-500" />
              <span className="text-3xl font-bold text-orange-600">{stats.pendingReviews}</span>
            </div>
            <p className="text-gray-600 text-sm">Pending Reviews</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* My Classes */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">My Classes</h2>
            </div>
            <div className="space-y-4">
              {classes.map((classItem) => (
                <div key={classItem.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <h3 className="font-semibold text-gray-800 mb-2">{classItem.name}</h3>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {classItem.students} students
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {classItem.schedule}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Submissions */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Recent Submissions</h2>
            </div>
            <div className="space-y-4">
              {submissions.map((submission) => (
                <div
                  key={submission.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800">{submission.studentName}</h3>
                      <p className="text-sm text-gray-600 mt-1">{submission.assignment}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        submission.status === 'pending'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {submission.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">Submitted {submission.submitted}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Today's Schedule</h2>
          </div>
          <div className="space-y-3">
            {schedule.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-400 to-blue-400 rounded-lg text-white font-bold">
                    {item.time}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.subject}</h3>
                    <p className="text-sm text-gray-600">{item.room}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2">
            <Plus className="h-6 w-6" />
            <span className="font-semibold">Create Assignment</span>
          </button>
          <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2">
            <CheckCircle className="h-6 w-6" />
            <span className="font-semibold">Grade Submissions</span>
          </button>
          <button className="bg-gradient-to-r from-green-500 to-purple-500 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2">
            <MessageSquare className="h-6 w-6" />
            <span className="font-semibold">Message Students</span>
          </button>
        </div>
      </div>
    </div>
  )
}

