"use client"

import { Button } from "@/components/ui/button"
import { Menu, X, User, LogOut, Calendar, GraduationCap, Mail, Home } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user')
    if (userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (e) {
        console.error('Error parsing user data:', e)
        localStorage.removeItem('user')
        localStorage.removeItem('sessionToken')
        setUser(null)
      }
    } else {
      setUser(null)
    }
  }, [])

  // Listen for storage changes (when user logs in from another tab)
  useEffect(() => {
    const handleStorageChange = () => {
      const userData = localStorage.getItem('user')
      if (userData) {
        try {
          setUser(JSON.parse(userData))
        } catch (e) {
          console.error('Error parsing user data:', e)
          localStorage.removeItem('user')
          localStorage.removeItem('sessionToken')
          setUser(null)
        }
      } else {
        setUser(null)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('sessionToken')
    setUser(null)
    window.location.href = '/'
  }

  // Function to refresh user state (can be called from other components)
  const refreshUserState = () => {
    const userData = localStorage.getItem('user')
    if (userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (e) {
        console.error('Error parsing user data:', e)
        localStorage.removeItem('user')
        localStorage.removeItem('sessionToken')
        setUser(null)
      }
    } else {
      setUser(null)
    }
  }

  // Expose refresh function globally for other components to use
  useEffect(() => {
    (window as any).refreshUserState = refreshUserState
    return () => {
      delete (window as any).refreshUserState
    }
  }, [])

  return (
    <header className="fixed w-full bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm z-50">
      <div className="container mx-auto px-6 flex items-center justify-between h-16">
        
        {/* Logo + Name */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.jpg"
            alt="Logo"
            width={40}
            height={40}
            className="h-10 w-auto"
          />
          <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent text-xl font-bold">
            K-12 EduTech
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 font-medium">
          {user && (
            <Link href={`/dashboard/${user.role}`} className="relative text-gray-700 hover:text-blue-500 transition after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-gradient-to-r from-blue-500 to-green-400 after:left-0 after:-bottom-1 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">
              Dashboard
            </Link>
          )}
          <Link href="/programs" className="relative text-gray-700 hover:text-blue-500 transition after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-gradient-to-r from-blue-500 to-green-400 after:left-0 after:-bottom-1 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">
            Programs
          </Link>
          <Link href="/about" className="relative text-gray-700 hover:text-blue-500 transition after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-gradient-to-r from-blue-500 to-green-400 after:left-0 after:-bottom-1 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">
            About
          </Link>
          <Link href="/contact" className="relative text-gray-700 hover:text-blue-500 transition after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-gradient-to-r from-blue-500 to-green-400 after:left-0 after:-bottom-1 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">
            Contact
          </Link>
          <Link href="/gamified" className="relative text-gray-700 hover:text-blue-500 transition after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-gradient-to-r from-blue-500 to-green-400 after:left-0 after:-bottom-1 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">
            Activities
          </Link>
        </nav>

        {/* Buttons + Mobile Toggle */}
        <div className="flex items-center space-x-4">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button 
                  className="flex items-center gap-2.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200 active:scale-95"
                  onMouseLeave={(e) => e.currentTarget.blur()}
                >
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-green-400 flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-gray-700 hidden sm:inline">{user.name}</span>
                  <span className="text-xs font-medium bg-gradient-to-r from-blue-500 to-green-400 text-white px-2.5 py-1 rounded-full capitalize shadow-sm">
                    {user.role}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72 p-4 rounded-2xl shadow-2xl border border-gray-200/80 bg-white backdrop-blur-sm">
                {/* Header */}
                <div className="mb-3 pb-3 border-b border-gray-200">
                  <DropdownMenuLabel className="px-0 py-0 text-base font-bold text-gray-900 flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-green-400 flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <span>My Account</span>
                  </DropdownMenuLabel>
                </div>

                {/* Dashboard Link */}
                <Link 
                  href={`/dashboard/${user.role}`} 
                  className="flex items-center gap-3 w-full px-4 py-3 mb-3 rounded-xl bg-gradient-to-r from-blue-50 to-green-50 hover:from-blue-100 hover:to-green-100 active:scale-[0.98] border border-blue-200/50 transition-all duration-200 cursor-pointer group"
                  onClick={(e) => {
                    // Close dropdown after navigation
                    setTimeout(() => {
                      const ctx = (window as any).__dropdown_menu_context
                      if (ctx?.setOpen) ctx.setOpen(false)
                    }, 150)
                  }}
                >
                  <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-400 to-green-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Home className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">Dashboard</div>
                    <div className="text-xs text-gray-500">Go to my {user.role} dashboard</div>
                  </div>
                </Link>

                <DropdownMenuSeparator className="my-3 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                
                {/* User Information Card */}
                <div className="px-2 py-3 space-y-3 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-200/60 mb-3">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Profile Details</div>
                  
                  {user.role === 'student' ? (
                    <>
                      {/* Age */}
                      <div className="flex items-center gap-3 px-3 py-2 bg-white/60 rounded-lg border border-gray-200/50 transition-colors select-none pointer-events-none">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                          <Calendar className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Age</div>
                          <div className="text-sm font-bold text-gray-800 truncate">{user.age || 'N/A'}</div>
                        </div>
                      </div>

                      {/* Grade */}
                      <div className="flex items-center gap-3 px-3 py-2 bg-white/60 rounded-lg border border-gray-200/50 transition-colors select-none pointer-events-none">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center flex-shrink-0">
                          <GraduationCap className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Grade</div>
                          <div className="text-sm font-bold text-gray-800 truncate">{user.grade || 'N/A'}</div>
                        </div>
                      </div>

                      {/* Email */}
                      <div className="flex items-start gap-3 px-3 py-2 bg-white/60 rounded-lg border border-gray-200/50 transition-colors select-none pointer-events-none">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Mail className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Email</div>
                          <div className="text-xs font-medium text-gray-700 break-all leading-relaxed">{user.email}</div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Age */}
                      <div className="flex items-center gap-3 px-3 py-2 bg-white/60 rounded-lg border border-gray-200/50 transition-colors select-none pointer-events-none">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                          <Calendar className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Age</div>
                          <div className="text-sm font-bold text-gray-800 truncate">{user.age || 'N/A'}</div>
                        </div>
                      </div>

                      {/* Email */}
                      <div className="flex items-start gap-3 px-3 py-2 bg-white/60 rounded-lg border border-gray-200/50 transition-colors select-none pointer-events-none">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Mail className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Email</div>
                          <div className="text-xs font-medium text-gray-700 break-all leading-relaxed">{user.email}</div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <DropdownMenuSeparator className="my-3 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                
                {/* Logout Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleLogout()
                    // Close dropdown
                    setTimeout(() => {
                      const ctx = (window as any).__dropdown_menu_context
                      if (ctx?.setOpen) ctx.setOpen(false)
                    }, 100)
                  }}
                  className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 active:scale-[0.98] text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login">
              <Button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-green-400 text-white rounded-lg shadow-md hover:shadow-lg transition">
                Sign In
              </Button>
            </Link>
          )}

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-white/95 backdrop-blur-md">
          <nav className="container py-4 space-y-4">
            {user && (
              <Link href={`/dashboard/${user.role}`} className="block text-sm font-medium hover:text-blue-500">
                Dashboard
              </Link>
            )}
            <Link href="/programs" className="block text-sm font-medium hover:text-blue-500">
              Programs
            </Link>
            <Link href="/about" className="block text-sm font-medium hover:text-blue-500">
              About
            </Link>
            <Link href="/contact" className="block text-sm font-medium hover:text-blue-500">
              Contact
            </Link>
            <Link href="/gamified" className="block text-sm font-medium hover:text-blue-500">
              Activities
            </Link>
            {user ? (
              <div className="space-y-4 pt-2">
                {/* User Header */}
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl border border-blue-200/50">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-400 to-green-400 flex items-center justify-center flex-shrink-0 shadow-md">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-base font-bold text-gray-800 truncate">{user.name}</div>
                    <span className="text-xs font-semibold bg-gradient-to-r from-blue-500 to-green-400 text-white px-3 py-1 rounded-full capitalize inline-block mt-1.5 shadow-sm">
                      {user.role}
                    </span>
                  </div>
                </div>

                {/* Dashboard Link */}
                <Link 
                  href={`/dashboard/${user.role}`}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-blue-50 to-green-50 hover:from-blue-100 hover:to-green-100 border border-blue-200/50 transition-all"
                >
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-400 to-green-400 flex items-center justify-center">
                    <Home className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">Go to Dashboard</div>
                    <div className="text-xs text-gray-500">Access your {user.role} portal</div>
                  </div>
                </Link>

                {/* User Information Card */}
                <div className="p-4 space-y-3 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-200/60">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Profile Details</div>
                  
                  {user.role === 'student' ? (
                    <>
                      <div className="flex items-center gap-3 px-3 py-2.5 bg-white/70 rounded-lg border border-gray-200/50">
                        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                          <Calendar className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Age</div>
                          <div className="text-sm font-bold text-gray-800">{user.age || 'N/A'}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 px-3 py-2.5 bg-white/70 rounded-lg border border-gray-200/50">
                        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center flex-shrink-0">
                          <GraduationCap className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Grade</div>
                          <div className="text-sm font-bold text-gray-800">{user.grade || 'N/A'}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 px-3 py-2.5 bg-white/70 rounded-lg border border-gray-200/50">
                        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Mail className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Email</div>
                          <div className="text-xs font-medium text-gray-700 break-all leading-relaxed">{user.email}</div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 px-3 py-2.5 bg-white/70 rounded-lg border border-gray-200/50">
                        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                          <Calendar className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Age</div>
                          <div className="text-sm font-bold text-gray-800">{user.age || 'N/A'}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 px-3 py-2.5 bg-white/70 rounded-lg border border-gray-200/50">
                        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Mail className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 font-medium mb-0.5">Email</div>
                          <div className="text-xs font-medium text-gray-700 break-all leading-relaxed">{user.email}</div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link href="/login" className="block text-sm font-medium hover:text-blue-500">
                Sign In
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
