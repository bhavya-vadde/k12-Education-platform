"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { GraduationCap } from "lucide-react" // Changed icon to be more relevant for a teacher
import { loginUser } from "@/utils/auth"

export default function TeacherLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    try {
      // The third argument is changed to "teacher" for the auth function
      await loginUser(email, password, "teacher")
      alert("Teacher logged in ✅")
      // Redirect to the teacher's dashboard
      window.location.href = "/dashboard/teacher"
    } catch (err: any) {
      setError(err.message)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-xl font-bold">Teacher Login</CardTitle>
          <p className="text-sm text-gray-500">Access your teacher dashboard</p>
        </CardHeader>

        <CardContent>
          {/* ================= Teacher Icon Circle ================= */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-3">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
          </div>

          {/* ================= Teacher Form ================= */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <Label>Password</Label>
              <Input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}

            {/* OTP Button (optional) */}
            {/* <Button
              variant="outline"
              className="w-full h-12 border-purple-400 text-purple-500 hover:bg-purple-50"
              type="button"
            >
              Send OTP
            </Button> */}

            {/* Sign In Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-purple-400 to-pink-400 text-white hover:opacity-90"
            >
              Sign In as Teacher
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}