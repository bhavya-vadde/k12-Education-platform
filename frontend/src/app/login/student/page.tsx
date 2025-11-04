"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { User } from "lucide-react"
import { loginUser } from "@/utils/auth"

export default function StudentLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    try {
      await loginUser(email, password, "student")
      alert("Student logged in ✅")
      window.location.href = "/dashboard/student"
    } catch (err: any) {
      setError(err.message)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-xl font-bold">Student Login</CardTitle>
          <p className="text-sm text-gray-500">Access your courses & assignments</p>
        </CardHeader>

        <CardContent>
          {/* ================= Student Icon Circle ================= */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-3">
              <User className="h-8 w-8 text-white" />
            </div>
          </div>

          {/* ================= Student Form ================= */}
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

            {/* OTP Button */}
            {/* <Button
              variant="outline"
              className="w-full h-12 border-blue-400 text-blue-500 hover:bg-blue-50"
              type="button"
            >
              Send OTP
            </Button> */}

            {/* Sign In Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-blue-400 to-green-400 text-white hover:opacity-90"
            >
              Sign In as Student
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
