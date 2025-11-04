// utils/auth.ts
export interface LoginResponse {
  token: string
  user: any
}

const apiBase =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"

// Log API base for debugging (remove in production)
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  console.log("🔗 API Base URL:", apiBase)
}

// ----------------- LOGIN -----------------
export async function loginUser(
  email: string,
  password: string,
  role: "student" | "parent" | "teacher"
): Promise<LoginResponse> {
  try {
    const res = await fetch(`${apiBase}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password, role }),
    })

    // Handle network errors
    if (!res.ok) {
      if (res.status === 404) {
        throw new Error(`Backend server not found at ${apiBase}. Make sure the backend is running on port 5000.`)
      }
      const data = await res.json().catch(() => ({ error: "Login failed" }))
      throw new Error(data.error || `Login failed with status ${res.status}`)
    }

    const data = await res.json()

    // Save session safely
    if (typeof window !== "undefined") {
      localStorage.setItem("sessionToken", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
      
      // Trigger navigation refresh
      if ((window as any).refreshUserState) {
        (window as any).refreshUserState()
      }
    }

    return data
  } catch (error: any) {
    // Handle fetch errors (network issues, CORS, etc.)
    if (error.message && error.message.includes("fetch")) {
      throw new Error(`Cannot connect to backend at ${apiBase}. Is the server running?`)
    }
    throw error
  }
}

// ----------------- REGISTER -----------------
export async function registerUser(
  name: string,
  email: string,
  password: string,
  role: "student" | "parent" | "teacher",
  extra?: { grade?: string; phone?: string }
): Promise<any> {
  const payload: Record<string, any> = { name, email, password, role }

  // attach role-specific fields
  if (role === "student" && extra?.grade) {
    payload.grade = extra.grade
  }
  if ((role === "parent" || role === "teacher") && extra?.phone) {
    payload.phone = extra.phone
  }

  const res = await fetch(`${apiBase}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  })

  const data = await res.json()
  if (!res.ok) throw new Error(data.error || "Registration failed")
  return data
}

// ----------------- FORGOT PASSWORD -----------------
export async function forgotPassword(
  email: string,
  role: "student" | "parent" | "teacher"
): Promise<any> {
  const res = await fetch(`${apiBase}/api/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, role }),
  })

  const data = await res.json()
  if (!res.ok) throw new Error(data.error || "Failed to send reset email")
  return data
}

// ----------------- RESET PASSWORD -----------------
export async function resetPassword(
  token: string,
  newPassword: string,
  role: "student" | "parent" | "teacher"
): Promise<any> {
  const res = await fetch(`${apiBase}/api/auth/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, newPassword, role }),
  })

  const data = await res.json()
  if (!res.ok) throw new Error(data.error || "Failed to reset password")
  return data
}

// ----------------- LOGOUT -----------------
export async function logoutUser(): Promise<void> {
  try {
    // Optional: tell backend to clear cookie/session if endpoint exists
    await fetch(`${apiBase}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    })
  } catch {
    // ignore network errors
  }

  // Always clear local session
  if (typeof window !== "undefined") {
    localStorage.removeItem("sessionToken")
    localStorage.removeItem("user")
  }
}
