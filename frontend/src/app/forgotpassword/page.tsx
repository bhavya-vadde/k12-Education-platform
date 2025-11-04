"use client"

import React, { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Mail } from "lucide-react"
import { forgotPassword } from "@/utils/auth"

export default function ForgotPasswordPage({ params }: { params: { role: string } }) {
  const { role } = params // "student" | "parent" | "teacher"
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setMessage("")

    if (!email) {
      setError("Email is required")
      return
    }

    setLoading(true)
    try {
      await forgotPassword(email, role as "student" | "parent" | "teacher") // using SMTP backend endpoint
      setMessage(`✅ Reset link sent to ${email}`)
      setEmail("")
    } catch (err: any) {
      setError(err.message || "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  // Gradient background per role
  const gradients: Record<string, string> = {
    student: "bg-gradient-to-r from-blue-500 to-green-400",
    parent: "bg-gradient-to-r from-purple-500 to-pink-400",
    teacher: "bg-gradient-to-r from-indigo-500 to-violet-500",
  }

  return (
    <div className={`min-h-screen flex items-center justify-center ${gradients[role] || "bg-gray-50"} p-4`}>
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardHeader>
          <CardTitle className="text-xl text-center text-gray-700 capitalize">
            {role} Forgot Password
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}
            {message && <p className="text-sm text-green-600">{message}</p>}

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gray-700 text-white hover:bg-gray-800"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
