"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Heart,
  Brain,
  Moon,
  MessageCircle,
  Calendar,
  Award,
  TrendingUp,
  Sparkles,
  Users,
  Settings,
  AlertTriangle,
  Phone,
  CheckCircle2,
} from "lucide-react"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { demoUsers, demoHealthData, demoRecoveryPlan } from "@/lib/demo-data"

export default function PatientDashboard() {
  const [currentUser, setCurrentUser] = useState(demoUsers.patient)
  const [healthData, setHealthData] = useState(demoHealthData)
  const [todaysPlan, setTodaysPlan] = useState(demoRecoveryPlan)
  const [currentMood, setCurrentMood] = useState(7)
  const [healingScore, setHealingScore] = useState(78)
  const [isLoading, setIsLoading] = useState(true)
  const [moodTrend, setMoodTrend] = useState("improving")
  const [riskLevel, setRiskLevel] = useState("low")
  const [lastMoodCheck, setLastMoodCheck] = useState("2 hours ago")
  const [aiInsights, setAiInsights] = useState([
    "Your mood has been stable for 3 days - great progress!",
    "Consider a VR session if you feel stressed today",
    "Family connection time scheduled for this evening",
  ])

  const moodData = [
    { date: "2024-01-15", morning: 6, evening: 7, anxiety: 4, energy: 6 },
    { date: "2024-01-16", morning: 7, evening: 6, anxiety: 3, energy: 7 },
    { date: "2024-01-17", morning: 5, evening: 8, anxiety: 6, energy: 5 },
    { date: "2024-01-18", morning: 8, evening: 7, anxiety: 2, energy: 8 },
    { date: "2024-01-19", morning: 7, evening: 9, anxiety: 3, energy: 7 },
    { date: "2024-01-20", morning: 6, evening: 7, anxiety: 4, energy: 6 },
    { date: "2024-01-21", morning: 8, evening: 8, anxiety: 2, energy: 9 },
  ]

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setIsLoading(false), 1000)

    // Simulate real-time updates
    const interval = setInterval(() => {
      setHealingScore((prev) => Math.min(100, prev + Math.random() * 2 - 1))
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const getMoodEmoji = (score: number) => {
    if (score >= 8) return "😊"
    if (score >= 6) return "🙂"
    if (score >= 4) return "😐"
    return "😔"
  }

  const getMoodGradient = (score: number) => {
    if (score >= 8) return "mood-energized"
    if (score >= 6) return "mood-calm"
    return "mood-low"
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-orange-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const completedTasks = todaysPlan.filter((task) => task.completed).length
  const progressPercentage = (completedTasks / todaysPlan.length) * 100

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading your healing journey...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-serif font-bold text-gray-800">HealthVerse AI</h1>
                <p className="text-sm text-gray-600">Welcome back, {currentUser.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button
                size="sm"
                className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white"
                onClick={() => (window.location.href = "/mood-checker")}
              >
                <Heart className="w-4 h-4 mr-1" />
                Mood Check
              </Button>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Recovery Day 6
              </Badge>
              <Avatar>
                <AvatarImage src="/asian-woman-smiling.png" alt={currentUser.name} />
                <AvatarFallback>SC</AvatarFallback>
              </Avatar>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {riskLevel !== "low" && (
          <Card className="mb-6 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <div className="flex-1">
                  <p className="font-medium text-orange-800">Mood Alert</p>
                  <p className="text-sm text-orange-700">
                    Your recent mood patterns suggest you might benefit from additional support.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
                    <Phone className="w-4 h-4 mr-1" />
                    Call Support
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => (window.location.href = "/vr-rooms")}>
                    VR Healing
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Healing Score */}
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Healing Score</p>
                  <p className="text-3xl font-bold text-teal-600">{Math.round(healingScore)}</p>
                </div>
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center animate-breathe">
                  <TrendingUp className="w-6 h-6 text-teal-600" />
                </div>
              </div>
              <Progress value={healingScore} className="h-2" />
              <p className="text-xs text-gray-500 mt-2">+5 from yesterday</p>
            </CardContent>
          </Card>

          {/* Mood Today */}
          <Card className={`bg-white/90 backdrop-blur-sm border-0 shadow-lg ${getMoodGradient(currentMood)}`}>
            <CardContent className="p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium opacity-90">Mood Today</p>
                  <p className="text-3xl font-bold">{currentMood}/10</p>
                </div>
                <div className="text-4xl animate-float">{getMoodEmoji(currentMood)}</div>
              </div>
              <p className="text-xs opacity-80">Last check: {lastMoodCheck}</p>
            </CardContent>
          </Card>

          {/* Heart Rate */}
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Heart Rate</p>
                  <p className="text-3xl font-bold text-red-500">72 BPM</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center animate-pulse">
                  <Heart className="w-6 h-6 text-red-500" />
                </div>
              </div>
              <p className="text-xs text-gray-500">Resting rate: Normal</p>
            </CardContent>
          </Card>

          {/* Sleep Quality */}
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Sleep Quality</p>
                  <p className="text-3xl font-bold text-indigo-600">7.5h</p>
                </div>
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Moon className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
              <p className="text-xs text-gray-500">Deep sleep: 2.1h</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-serif">Quick Actions</CardTitle>
                <CardDescription>Access your healing tools instantly</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    className="h-20 bg-gradient-to-br from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white flex-col gap-2 animate-glow"
                    onClick={() => (window.location.href = "/ai-health-agent")}
                  >
                    <Brain className="w-6 h-6" />
                    <span className="text-sm">AI Health Agent</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 hover:bg-coral-50 hover:border-coral-300 bg-transparent"
                    onClick={() => (window.location.href = "/fitness-coach")}
                  >
                    <Calendar className="w-6 h-6 text-coral-500" />
                    <span className="text-sm">Fitness Coach</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 hover:bg-yellow-50 hover:border-yellow-300 bg-transparent"
                    onClick={() => (window.location.href = "/meal-planner")}
                  >
                    <Sparkles className="w-6 h-6 text-yellow-600" />
                    <span className="text-sm">Meal Planner</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 hover:bg-purple-50 hover:border-purple-300 bg-transparent"
                    onClick={() => (window.location.href = "/vr-rooms")}
                  >
                    <Users className="w-6 h-6 text-purple-500" />
                    <span className="text-sm">VR Healing</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-serif">Mood & Recovery Trends</CardTitle>
                <CardDescription>Your emotional and physical healing journey over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={moodData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) =>
                          new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                        }
                        stroke="#666"
                      />
                      <YAxis stroke="#666" domain={[0, 10]} />
                      <Tooltip
                        labelFormatter={(value) => new Date(value).toLocaleDateString()}
                        contentStyle={{
                          backgroundColor: "rgba(255, 255, 255, 0.95)",
                          border: "none",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="morning"
                        stroke="#4DB6AC"
                        strokeWidth={3}
                        name="Morning Mood"
                        dot={{ fill: "#4DB6AC", strokeWidth: 2, r: 4 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="evening"
                        stroke="#FF8A65"
                        strokeWidth={3}
                        name="Evening Mood"
                        dot={{ fill: "#FF8A65", strokeWidth: 2, r: 4 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="anxiety"
                        stroke="#FFC107"
                        strokeWidth={2}
                        name="Anxiety Level"
                        strokeDasharray="5 5"
                        dot={{ fill: "#FFC107", strokeWidth: 2, r: 3 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="energy"
                        stroke="#9C27B0"
                        strokeWidth={2}
                        name="Energy Level"
                        dot={{ fill: "#9C27B0", strokeWidth: 2, r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 p-4 bg-teal-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-teal-600" />
                    <span className="font-medium text-teal-800">Mood Insights</span>
                  </div>
                  <p className="text-sm text-teal-700">
                    Your mood trend is <strong>{moodTrend}</strong>. Evening moods are consistently higher than morning
                    moods, suggesting better emotional regulation throughout the day. Anxiety levels have decreased 40%
                    this week.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium">Daily Mood Check</p>
                    <p className="text-sm opacity-80">How are you feeling today?</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed mb-4">
                  Regular mood tracking helps us provide better support and early intervention when needed.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white border-0 w-full"
                  onClick={() => (window.location.href = "/mood-checker")}
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Start Mood Check
                </Button>
              </CardContent>
            </Card>

            {/* Today's Progress */}
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-serif">Today's Progress</CardTitle>
                <CardDescription>
                  {completedTasks} of {todaysPlan.length} tasks completed
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <Progress value={progressPercentage} className="h-3" />
                  <p className="text-sm text-gray-600 mt-2">{Math.round(progressPercentage)}% complete</p>
                </div>

                <div className="space-y-3">
                  {todaysPlan.slice(0, 4).map((task) => (
                    <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                      <div className={`w-4 h-4 rounded-full ${task.completed ? "bg-teal-500" : "bg-gray-300"}`} />
                      <div className="flex-1">
                        <p
                          className={`text-sm font-medium ${task.completed ? "text-gray-500 line-through" : "text-gray-800"}`}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs text-gray-500">{task.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-full mt-4 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white"
                  onClick={() => (window.location.href = "/recovery-plan")}
                >
                  View Full Plan
                </Button>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-serif">Recent Achievements</CardTitle>
                <CardDescription>Celebrating your progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-yellow-50 to-yellow-100">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-white text-lg">
                      ⚡
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Healing Streak</p>
                      <p className="text-xs text-gray-600">5 days of consistent progress</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-green-50 to-green-100">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-lg">
                      🌲
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">VR Explorer</p>
                      <p className="text-xs text-gray-600">Visited all healing environments</p>
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full mt-4 bg-transparent"
                  onClick={() => (window.location.href = "/achievements")}
                >
                  <Award className="w-4 h-4 mr-2" />
                  View All Achievements
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center animate-glow">
                    <Brain className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium">AI Insights</p>
                    <p className="text-sm opacity-80">Personalized recommendations</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {aiInsights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-white/60 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm leading-relaxed">{insight}</p>
                    </div>
                  ))}
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white border-0"
                  onClick={() => (window.location.href = "/chat")}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat with SwasthAI
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
