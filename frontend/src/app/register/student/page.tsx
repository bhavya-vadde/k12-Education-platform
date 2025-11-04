"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BookOpen, User, Mail, GraduationCap, Lock, Eye, EyeOff, Check, X } from "lucide-react"
import Navigation from "@/components/navigation"
import { registerUser } from "@/utils/auth"

export default function StudentRegisterPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    grade: "",
    password: "",
    confirmPassword: "",
  })

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [passwordRules, setPasswordRules] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
  })

  const handlePasswordChange = (value: string) => {
    setForm({ ...form, password: value })
    setPasswordRules({
      length: value.length >= 8,
      uppercase: /[A-Z]/.test(value),
      lowercase: /[a-z]/.test(value),
      number: /[0-9]/.test(value),
      specialChar: /[!@#$%^&*]/.test(value),
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    const { length, uppercase, lowercase, number } = passwordRules
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!form.firstName || !form.lastName) {
      setError("Please enter your first and last name.")
      return
    }
    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address.")
      return
    }
    if (!length || !uppercase || !lowercase || !number) {
      setError("Password must include uppercase, lowercase, number & 8+ characters.")
      return
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    setLoading(true)
    try {
      const fullName = `${form.firstName} ${form.lastName}`
      await registerUser(fullName, form.email, form.password, "student", { grade: form.grade })
      alert("Student registered 🎉 Verify your email to continue.")
      window.location.href = "/login/student"
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const renderRule = (rule: boolean, text: string) => (
    <div className="flex items-center gap-2 text-sm">
      {rule ? <Check className="w-4 h-4 text-green-600" /> : <X className="w-4 h-4 text-red-600" />}
      <span>{text}</span>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="gradient-hero text-primary-foreground py-16">
        <div className="container text-center">
          <div className="flex items-center justify-center mb-6">
            <BookOpen className="h-12 w-12 mr-4" />
            <h1 className="font-poppins text-4xl md:text-5xl font-bold">Student Registration</h1>
          </div>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Join our K-12 platform and unlock your personalized learning experience 🚀
          </p>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16">
        <div className="container max-w-3xl mx-auto">
          <Card className="shadow-xl border-0">
            <CardHeader className="text-center pb-2">
              <CardTitle className="font-poppins text-2xl">Create Your Account</CardTitle>
              <CardDescription>Fill in your details to start your learning journey</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First & Last Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="Enter your first name"
                        className="h-12 pl-10"
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Enter your last name"
                      className="h-12"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* Email & Grade */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        className="h-12 pl-10"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade *</Label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <Input
                        id="grade"
                        type="text"
                        placeholder="e.g. 5th"
                        className="h-12 pl-10"
                        value={form.grade}
                        onChange={(e) => setForm({ ...form, grade: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2 relative">
                  <Label htmlFor="password">Password *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
                      className="h-12 pl-10"
                      value={form.password}
                      onChange={(e) => handlePasswordChange(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  {/* Password Rules */}
                  {form.password && (
                    <div className="mt-2 flex flex-col gap-1">
                      {renderRule(passwordRules.length, "At least 8 characters")}
                      {renderRule(passwordRules.uppercase, "Contains uppercase letter")}
                      {renderRule(passwordRules.lowercase, "Contains lowercase letter")}
                      {renderRule(passwordRules.number, "Contains a number")}
                      {renderRule(passwordRules.specialChar, "Contains a special character (!@#$%^&*)")}
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2 relative">
                  <Label htmlFor="confirmPassword">Confirm Password *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter your password"
                      className="h-12 pl-10"
                      value={form.confirmPassword}
                      onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {form.confirmPassword && form.confirmPassword !== form.password && (
                    <p className="text-sm text-red-600 mt-1">Passwords do not match</p>
                  )}
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <div className="flex items-center justify-center pt-6">
                  <Button
                    type="submit"
                    className="h-14 px-12 bg-gradient-to-r from-blue-400 to-green-400 text-white hover:opacity-90 text-lg font-semibold"
                    disabled={loading}
                  >
                    {loading ? "Registering..." : "Complete Registration"}
                  </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  <p>
                    By registering, you agree to our{" "}
                    <a href="/terms" className="text-primary hover:underline">Terms of Service</a>{" "}
                    and{" "}
                    <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
