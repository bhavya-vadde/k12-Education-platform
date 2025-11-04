"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function VerifyPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const email = searchParams.get("email") // ✅ added email from query
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (!token || !email) {   // ✅ check both token & email
      setStatus("error")
      setMessage("Invalid verification link ❌")
      return
    }

    async function verifyEmail() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/verify-email`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, email }), // ✅ send both
        })

        const data = await res.json()
        if (!res.ok) throw new Error(data.error || data.message || "Verification failed")

        setStatus("success")
        setMessage(`${data.message || "Email verified successfully ✅"} Redirecting...`)

        // Auto redirect
        setTimeout(() => {
          router.push("/login/student")
        }, 3000)
      } catch (err: any) {
        setStatus("error")
        setMessage(err?.message || "Something went wrong ❌")
      }
    }

    verifyEmail()
  }, [token, email, router]) // ✅ added email as dependency

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle>Email Verification</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          {status === "loading" && <p className="text-gray-600">Verifying your email...</p>}
          {status === "success" && (
            <>
              <p className="text-green-600 font-medium">{message}</p>
              <Button className="w-full mt-4" onClick={() => router.push("/login/student")}>
                Go to Login
              </Button>
            </>
          )}
          {status === "error" && (
            <>
              <p className="text-red-600 font-medium">{message}</p>
              <Button className="w-full mt-4" onClick={() => router.push("/register/student")}>
                Try Again
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
