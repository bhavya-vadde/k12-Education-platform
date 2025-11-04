"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Navigation from "@/components/navigation"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Users, GraduationCap, BookOpen } from "lucide-react"
import { loginUser } from "@/utils/auth"
import Link from "next/link"

export default function LoginPage() {
  const [role, setRole] = useState<"student" | "parent" | "teacher">("student")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    try {
      await loginUser(email, password, role)
      alert(`${role.charAt(0).toUpperCase() + role.slice(1)} logged in ✅`)
      window.location.href = `/dashboard/${role}`
    } catch (err: any) {
      setError(err.message)
    }
  }

  const portalContent = {
    student: {
      title: "Student Portal",
      description: "Access your courses, assignments, and progress tracking",
      buttonStyle: "from-blue-400 to-green-400",
      icon: <User className="h-8 w-8 text-white" />,
      iconBgStyle: "from-blue-400 to-green-400",
      heroStyle: "from-blue-500 via-cyan-500 to-green-500",
    },
    parent: {
      title: "Parent Portal",
      description: "Monitor your child’s progress and stay updated",
      buttonStyle: "from-purple-400 to-pink-400",
      icon: <Users className="h-8 w-8 text-white" />,
      iconBgStyle: "from-purple-400 to-pink-400",
      heroStyle: "from-purple-500 via-pink-500 to-red-500",
    },
    teacher: {
      title: "Teacher Portal",
      description: "Access classroom tools, assignments, and student records",
      buttonStyle: "from-blue-700 to-purple-600",
      icon: <GraduationCap className="h-8 w-8 text-white" />,
      iconBgStyle: "from-blue-700 to-purple-600",
      heroStyle: "from-indigo-600 via-blue-600 to-purple-700",
    },
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-gray-50 to-gray-100">
      <Navigation />

      {/* Flying background graphics */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Rocket SVG */}
        <div className="animate-float absolute left-10 top-20 w-16 opacity-20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="currentColor" className="text-blue-500">
            <path d="M32 2c-6 6-8 14-8 22s2 16 8 22 16 8 22 8 16-2 22-8c-6-6-8-14-8-22s2-16 8-22c-6-6-14-8-22-8s-16 2-22 8z"/>
            <circle cx="48" cy="32" r="6" fill="white"/>
          </svg>
        </div>

        {/* Book SVG */}
        <div className="animate-float-slow absolute right-20 top-40 w-16 opacity-20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="currentColor" className="text-green-600">
            <path d="M8 8h20c4 0 8 2 12 4 4-2 8-4 12-4h20v48H52c-4 0-8 2-12 4-4-2-8-4-12-4H8V8z"/>
          </svg>
        </div>

        {/* Rocket bottom */}
        <div className="animate-float absolute left-1/3 bottom-24 w-20 opacity-20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="currentColor" className="text-purple-500">
            <path d="M32 2c-6 6-8 14-8 22s2 16 8 22 16 8 22 8 16-2 22-8c-6-6-8-14-8-22s2-16 8-22c-6-6-14-8-22-8s-16 2-22 8z"/>
            <circle cx="48" cy="32" r="6" fill="white"/>
          </svg>
        </div>

        {/* Book bottom */}
        <div className="animate-float-slow absolute right-1/4 bottom-10 w-16 opacity-20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="currentColor" className="text-orange-600">
            <path d="M8 8h20c4 0 8 2 12 4 4-2 8-4 12-4h20v48H52c-4 0-8 2-12 4-4-2-8-4-12-4H8V8z"/>
          </svg>
        </div>
      </div>

      {/* Hero Section */}
      <section
        className={`relative z-10 pt-28 pb-32 md:pb-40 lg:pb-48 text-white bg-gradient-to-r ${portalContent[role].heroStyle} transition-colors duration-700 ease-in-out`}
      >
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="flex items-center justify-center mb-6">
            <BookOpen className="h-12 w-12 mr-4 text-white" />
            <h1 className="font-poppins text-4xl md:text-5xl font-bold">
              Welcome Back
            </h1>
          </div>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Sign in to continue your learning journey with our K-12 hybrid platform
          </p>
        </div>

        {/* Fade effect */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Login Card */}
      <div className="flex min-h-screen items-center justify-center -mt-24 py-12 relative z-10">
        <Card className="w-full max-w-md shadow-2xl border border-white/20 bg-white/40 backdrop-blur-xl rounded-2xl">
          {/* Dynamic Gradient Header */}
          <CardHeader className="text-center pb-2 relative">
            <div
              className={`relative rounded-t-2xl py-4 text-white bg-gradient-to-r ${portalContent[role].buttonStyle} transition-colors duration-700 ease-in-out`}
            >
              <CardTitle className="font-poppins text-2xl">Access Portal</CardTitle>
              <p className="text-sm opacity-90">Select your role to sign in</p>
            </div>
          </CardHeader>

          <CardContent>
            {/* Tabs */}
            <Tabs
              value={role}
              onValueChange={(val) => setRole(val as "student" | "parent" | "teacher")}
              className="w-full mb-6"
            >
              <TabsList className="grid w-full grid-cols-3 rounded-xl bg-gray-100/60 backdrop-blur-md">
                <TabsTrigger
                  value="student"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-700 ease-in-out ${
                    role === "student" ? `text-white bg-gradient-to-r ${portalContent.student.buttonStyle}` : "text-gray-700"
                  }`}
                >
                  <User className="h-4 w-4" />
                  Student
                </TabsTrigger>
                <TabsTrigger
                  value="parent"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-700 ease-in-out ${
                    role === "parent" ? `text-white bg-gradient-to-r ${portalContent.parent.buttonStyle}` : "text-gray-700"
                  }`}
                >
                  <Users className="h-4 w-4" />
                  Parent
                </TabsTrigger>
                <TabsTrigger
                  value="teacher"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-700 ease-in-out ${
                    role === "teacher" ? `text-white bg-gradient-to-r ${portalContent.teacher.buttonStyle}` : "text-gray-700"
                  }`}
                >
                  <GraduationCap className="h-4 w-4" />
                  Teacher
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Info */}
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <div
                  className={`h-16 w-16 rounded-full flex items-center justify-center mx-auto bg-gradient-to-r ${portalContent[role].iconBgStyle}`}
                >
                  {portalContent[role].icon}
                </div>
              </div>
              <h2 className="font-semibold">{portalContent[role].title}</h2>
              <p className="text-sm text-gray-600">{portalContent[role].description}</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {error && <p className="text-sm text-red-600">{error}</p>}

              <Button
                type="submit"
                className={`w-full h-12 text-white hover:opacity-90 bg-gradient-to-r ${portalContent[role].buttonStyle} transition-colors duration-700 ease-in-out`}
              >
                Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
              </Button>
            </form>

            {/* Links */}
            <div className="mt-4 text-center space-y-2">
              <a href="/forgot-password" className="text-blue-600 text-sm">
                Forgot password?
              </a>
              <p className="text-sm text-gray-600">
                New here?{" "}
                <Link href={`/register/${role}`} className="text-blue-600">
                  Create an account
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float 10s ease-in-out infinite;
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 6s ease infinite;
        }
      `}</style>
    </div>
  )
}
