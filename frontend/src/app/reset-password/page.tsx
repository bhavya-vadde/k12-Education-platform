"use client"

import React, { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Lock } from "lucide-react"
import { resetPassword } from "@/utils/auth"

export default function ResetPasswordPage({ params }: { params: { role: string } }) {
  const { role } = params  // student | parent | teacher
  const searchParams = useSearchParams()
  const token = searchParams.get("token")

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setMessage("")

    if (!token) {
      setError("Invalid or missing reset token.")
      return
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match ❌")
      return
    }

    setLoading(true)
    try {
      // Send token + password + role to backend
      await resetPassword(token, password, role as "student" | "parent" | "teacher")
      setMessage("✅ Password reset successful. You can now login.")
    } catch (err: any) {
      setError(err.message || "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  // Gradient colors per role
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
            {role} Reset Password
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>New Password *</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-12"
                  placeholder="Enter new password"
                  required
                />
              </div>
            </div>

            <div>
              <Label>Confirm Password *</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="pl-10 h-12"
                  placeholder="Confirm new password"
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
              {loading ? "Resetting..." : "Reset Password"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
