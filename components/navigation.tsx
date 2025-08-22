"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Home,
  Heart,
  MessageCircle,
  Users,
  Trophy,
  Shield,
  Dumbbell,
  Brain,
  Music,
  Phone,
  Gamepad2,
  Stethoscope,
  Menu,
  X,
  User,
  LogOut,
} from "lucide-react"
import { useState, useEffect } from "react"

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    try {
      const userData = localStorage.getItem("healthverse_user")
      if (userData) {
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
        console.log("[v0] User loaded:", parsedUser.name, parsedUser.role)
      }
    } catch (error) {
      console.error("[v0] Error loading user data:", error)
      localStorage.removeItem("healthverse_user")
    }
  }, [])

  const handleLogout = () => {
    if (confirm("Are you sure you want to sign out?")) {
      localStorage.removeItem("healthverse_user")
      setUser(null)
      console.log("[v0] User logged out successfully")
      window.location.href = "/"
    }
  }

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/dashboard", label: "Dashboard", icon: Heart },
    { href: "/mood-checker", label: "Mood Check", icon: Brain },
    { href: "/chat", label: "SwasthAI Chat", icon: MessageCircle },
    { href: "/emotion-sensing", label: "Emotion Sensing", icon: Brain },
    { href: "/ai-calling", label: "AI Calling", icon: Phone },
    { href: "/generative-worlds", label: "VR Worlds", icon: Gamepad2 },
    { href: "/neural-music", label: "Neural Music", icon: Music },
    { href: "/cognitive-twin", label: "AI Twin", icon: Brain },
    { href: "/family", label: "Family Support", icon: Users },
    { href: "/fitness-mentors", label: "Fitness Mentors", icon: Dumbbell },
    { href: "/achievements", label: "Achievements", icon: Trophy },
    { href: "/caregiver-dashboard", label: "Caregiver Hub", icon: Stethoscope },
    { href: "/safety-guardian", label: "Safety Guardian", icon: Shield },
  ]

  return (
    <>
      <nav className="bg-white/98 backdrop-blur-xl border-b border-gray-200/60 sticky top-0 z-50 shadow-lg shadow-gray-900/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative p-2 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Heart className="h-7 w-7 text-white" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-coral-400 to-coral-500 rounded-full animate-pulse shadow-sm"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black bg-gradient-to-r from-gray-900 via-teal-700 to-teal-600 bg-clip-text text-transparent tracking-tight">
                  HealthVerse AI
                </span>
                <span className="text-xs font-medium text-gray-500 -mt-1">Advanced Healthcare Platform</span>
              </div>
            </Link>

            <div className="hidden xl:flex items-center gap-2">
              {navItems.slice(0, 6).map((item) => (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2 px-4 py-2 h-10 hover:bg-gradient-to-r hover:from-teal-50 hover:to-teal-100 hover:text-teal-700 transition-all duration-200 font-medium text-gray-700 rounded-lg"
                  >
                    <item.icon className="h-4 w-4" />
                    <span className="text-sm">{item.label}</span>
                  </Button>
                </Link>
              ))}

              <div className="relative group">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2 px-4 py-2 h-10 hover:bg-gradient-to-r hover:from-teal-50 hover:to-teal-100 hover:text-teal-700 transition-all duration-200 font-medium text-gray-700 rounded-lg"
                >
                  <Stethoscope className="h-4 w-4" />
                  <span className="text-sm">More Tools</span>
                </Button>

                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200/60 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="p-2">
                    {navItems.slice(6).map((item) => (
                      <Link key={item.href} href={item.href}>
                        <Button
                          variant="ghost"
                          className="w-full justify-start gap-3 px-3 py-2 h-10 hover:bg-gradient-to-r hover:from-teal-50 hover:to-teal-100 hover:text-teal-700 transition-all duration-200 font-medium text-gray-700 rounded-lg"
                        >
                          <item.icon className="h-4 w-4" />
                          <span className="text-sm">{item.label}</span>
                        </Button>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {user ? (
                <div className="hidden md:flex items-center gap-4">
                  <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-teal-50 to-teal-100 rounded-xl border border-teal-200/50">
                    <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-gray-900">{user.name}</span>
                      <span className="text-xs text-teal-600 capitalize">{user.role}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="border-gray-300 hover:bg-gray-50 bg-white shadow-sm h-10 px-4"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    <span className="text-sm font-medium">Sign Out</span>
                  </Button>
                </div>
              ) : (
                <Link href="/auth">
                  <Button className="bg-gradient-to-r from-teal-600 via-teal-700 to-teal-800 hover:from-teal-700 hover:via-teal-800 hover:to-teal-900 text-white shadow-lg hover:shadow-xl transition-all duration-300 h-11 px-6 font-semibold rounded-xl">
                    Get Started Free
                  </Button>
                </Link>
              )}

              <Button
                variant="ghost"
                size="sm"
                className="xl:hidden h-10 w-10 p-0 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden bg-white/98 backdrop-blur-xl border-t border-gray-200/60 shadow-lg">
            <div className="px-6 py-6 space-y-2 max-h-96 overflow-y-auto">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-4 px-4 py-3 h-12 hover:bg-gradient-to-r hover:from-teal-50 hover:to-teal-100 hover:text-teal-700 transition-all duration-200 font-medium text-gray-700 rounded-lg"
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              ))}

              {user && (
                <div className="pt-4 border-t border-gray-200/60 space-y-3">
                  <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-teal-50 to-teal-100 rounded-lg">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900">{user.name}</span>
                      <span className="text-sm text-teal-600 capitalize">{user.role}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-4 px-4 py-3 h-12 border-gray-300 hover:bg-gray-50 bg-white font-medium rounded-lg"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-5 w-5" />
                    Sign Out
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
