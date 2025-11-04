"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Users, TrendingUp, Calendar, Bell, MessageSquare, BookOpen, Trophy, Mail } from "lucide-react"
import Navigation from "@/components/navigation"

export default function ParentDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check authentication
    const userData = localStorage.getItem('user')
    const token = localStorage.getItem('sessionToken')
    
    if (!userData || !token) {
      router.push('/login/parent')
      return
    }

    try {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role !== 'parent') {
        router.push(`/dashboard/${parsedUser.role}`)
        return
      }
      setUser(parsedUser)
    } catch (e) {
      console.error('Error parsing user data:', e)
      router.push('/login/parent')
    } finally {
      setLoading(false)
    }
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  // Mock data - replace with actual API calls later
  const stats = {
    childrenEnrolled: 2,
    avgPerformance: 85,
    upcomingEvents: 3,
    notifications: 5
  }

  const children = [
    {
      id: 1,
      name: "Emma Johnson",
      grade: "Grade 5",
      subjects: [
        { name: "Mathematics", score: 92, trend: "up" },
        { name: "Science", score: 88, trend: "up" },
        { name: "English", score: 85, trend: "stable" },
      ]
    },
    {
      id: 2,
      name: "Lucas Johnson",
      grade: "Grade 3",
      subjects: [
        { name: "Mathematics", score: 78, trend: "up" },
        { name: "Science", score: 82, trend: "stable" },
        { name: "English", score: 90, trend: "up" },
      ]
    },
  ]

  const achievements = [
    { id: 1, child: "Emma Johnson", achievement: "Completed Math Module 5", date: "2 days ago" },
    { id: 2, child: "Lucas Johnson", achievement: "Perfect Score on Science Quiz", date: "5 days ago" },
  ]

  const events = [
    { id: 1, title: "Parent-Teacher Meeting", date: "2025-01-20", time: "3:00 PM" },
    { id: 2, title: "School Science Fair", date: "2025-01-25", time: "10:00 AM" },
    { id: 3, title: "Monthly Progress Review", date: "2025-01-30", time: "4:00 PM" },
  ]

  const messages = [
    { id: 1, from: "Ms. Johnson", subject: "Emma's Progress Update", unread: true, date: "1 day ago" },
    { id: 2, from: "Mr. Smith", subject: "Lucas's Science Project", unread: false, date: "3 days ago" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-white">
      <Navigation />
      <div className="pt-16 container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome, {user.name}! 👨‍👩‍👧
          </h1>
          <p className="text-gray-600">
            Monitor your child's learning and communicate with teachers
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-8 w-8 text-blue-500" />
              <span className="text-3xl font-bold text-blue-600">{stats.childrenEnrolled}</span>
            </div>
            <p className="text-gray-600 text-sm">Children Enrolled</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-green-100">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="h-8 w-8 text-green-500" />
              <span className="text-3xl font-bold text-green-600">{stats.avgPerformance}%</span>
            </div>
            <p className="text-gray-600 text-sm">Avg Performance</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-purple-100">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="h-8 w-8 text-purple-500" />
              <span className="text-3xl font-bold text-purple-600">{stats.upcomingEvents}</span>
            </div>
            <p className="text-gray-600 text-sm">Upcoming Events</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-orange-100">
            <div className="flex items-center justify-between mb-2">
              <Bell className="h-8 w-8 text-orange-500" />
              <span className="text-3xl font-bold text-orange-600">{stats.notifications}</span>
            </div>
            <p className="text-gray-600 text-sm">Notifications</p>
          </div>
        </div>

        {/* Children's Progress */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Children's Progress</h2>
          <div className="space-y-6">
            {children.map((child) => (
              <div key={child.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{child.name}</h3>
                    <p className="text-gray-600">{child.grade}</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {child.subjects.map((subject, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-800">{subject.name}</span>
                        <span className="text-2xl font-bold text-green-600">{subject.score}%</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <TrendingUp className="h-4 w-4 mr-1 text-green-500" />
                        {subject.trend === "up" ? "Improving" : subject.trend === "stable" ? "Stable" : "Needs attention"}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Recent Achievements */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Recent Achievements</h2>
              <Trophy className="h-6 w-6 text-yellow-500" />
            </div>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800">{achievement.child}</h3>
                      <p className="text-sm text-gray-600 mt-1">{achievement.achievement}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">{achievement.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Upcoming Events</h2>
              <Calendar className="h-6 w-6 text-purple-500" />
            </div>
            <div className="space-y-4">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <h3 className="font-semibold text-gray-800 mb-2">{event.title}</h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(event.date).toLocaleDateString()} at {event.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Messages from Teachers */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Messages from Teachers</h2>
            <Mail className="h-6 w-6 text-blue-500" />
          </div>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`border rounded-lg p-4 hover:shadow-md transition ${
                  message.unread
                    ? "border-blue-300 bg-blue-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-800">{message.from}</h3>
                    <p className="text-sm text-gray-600 mt-1">{message.subject}</p>
                  </div>
                  {message.unread && (
                    <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                      New
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">{message.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2">
            <MessageSquare className="h-6 w-6" />
            <span className="font-semibold">Message Teachers</span>
          </button>
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2">
            <Calendar className="h-6 w-6" />
            <span className="font-semibold">View Calendar</span>
          </button>
          <button className="bg-gradient-to-r from-purple-500 to-green-500 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2">
            <BookOpen className="h-6 w-6" />
            <span className="font-semibold">View Reports</span>
          </button>
        </div>
      </div>
    </div>
  )
}

