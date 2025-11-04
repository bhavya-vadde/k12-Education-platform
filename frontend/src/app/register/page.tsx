"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Register</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Link href="/register/student">
            <Button className="w-full">Register as Student</Button>
          </Link>
          <Link href="/register/parent">
            <Button className="w-full">Register as Parent</Button>
          </Link>
          <Link href="/register/teacher">
            <Button className="w-full">Register as Teacher</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
