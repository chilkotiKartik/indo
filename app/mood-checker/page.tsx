"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Brain,
  Mic,
  MicOff,
  Smile,
  Meh,
  Frown,
  Sun,
  Moon,
  TrendingUp,
  AlertTriangle,
  Phone,
  Video,
  Headphones,
  Activity,
  Zap,
  Shield,
  ArrowLeft,
  Camera,
  Eye,
} from "lucide-react"
import Link from "next/link"

interface MoodEntry {
  id: string
  timestamp: Date
  type: "morning" | "evening"
  mood: number
  energy: number
  anxiety: number
  sleep?: number
  notes?: string
  voiceAnalysis?: {
    tone: "calm" | "stressed" | "sad" | "energetic"
    confidence: number
    transcript?: string
  }
  facialAnalysis?: {
    emotion: "happy" | "sad" | "neutral" | "anxious" | "tired"
    confidence: number
  }
}

export default function MoodChecker() {
  const [sessionId] = useState(() => `mood_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`)
  const [currentSession, setCurrentSession] = useState<"morning" | "evening">("morning")
  const [mood, setMood] = useState([7])
  const [energy, setEnergy] = useState([6])
  const [anxiety, setAnxiety] = useState([3])
  const [sleep, setSleep] = useState([7])
  const [notes, setNotes] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [voiceAnalysis, setVoiceAnalysis] = useState<any>(null)
  const [facialAnalysis, setFacialAnalysis] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [recentEntries, setRecentEntries] = useState<MoodEntry[]>([])
  const [aiResponse, setAiResponse] = useState<string>("")
  const [escalationLevel, setEscalationLevel] = useState<"none" | "mild" | "medium" | "severe">("none")
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    heartRate: 72,
    stressIndex: 3.2,
    coherenceScore: 7.8,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeMetrics((prev) => ({
        heartRate: Math.max(60, Math.min(100, prev.heartRate + (Math.random() - 0.5) * 4)),
        stressIndex: Math.max(1, Math.min(10, prev.stressIndex + (Math.random() - 0.5) * 0.3)),
        coherenceScore: Math.max(1, Math.min(10, prev.coherenceScore + (Math.random() - 0.5) * 0.2)),
      }))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  // Simulate getting time of day
  useEffect(() => {
    const hour = new Date().getHours()
    setCurrentSession(hour < 12 ? "morning" : "evening")
  }, [])

  useEffect(() => {
    const mockEntries: MoodEntry[] = [
      {
        id: "1",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        type: "evening",
        mood: 6,
        energy: 5,
        anxiety: 4,
        sleep: 6,
        notes: "Feeling okay, but a bit tired from work",
        voiceAnalysis: { tone: "calm", confidence: 0.85 },
      },
      {
        id: "2",
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
        type: "morning",
        mood: 5,
        energy: 4,
        anxiety: 6,
        sleep: 5,
        notes: "Didn't sleep well, feeling anxious about today",
        facialAnalysis: { emotion: "tired", confidence: 0.78 },
      },
    ]
    setRecentEntries(mockEntries)
  }, [])

  // Calculate escalation level based on mood data
  useEffect(() => {
    const currentMood = mood[0]
    const currentAnxiety = anxiety[0]
    const currentEnergy = energy[0]

    if (currentMood <= 3 || currentAnxiety >= 8) {
      setEscalationLevel("severe")
    } else if (currentMood <= 5 || currentAnxiety >= 6) {
      setEscalationLevel("medium")
    } else if (currentMood <= 6 || currentAnxiety >= 4) {
      setEscalationLevel("mild")
    } else {
      setEscalationLevel("none")
    }
  }, [mood, anxiety, energy])

  const handleVoiceRecording = () => {
    setIsRecording(!isRecording)

    if (!isRecording) {
      setTimeout(() => {
        const tones = ["calm", "stressed", "sad", "energetic"] as const
        const mockAnalysis = {
          tone: tones[Math.floor(Math.random() * tones.length)],
          confidence: Math.random() * 0.3 + 0.7,
          transcript:
            "I'm feeling a bit overwhelmed today, but trying to stay positive. The breathing exercises have been helping.",
        }
        setVoiceAnalysis(mockAnalysis)
        setIsRecording(false)

        // Adjust mood based on voice analysis
        if (mockAnalysis.tone === "stressed") {
          setMood([Math.max(1, mood[0] - 1)])
          setAnxiety([Math.min(10, anxiety[0] + 1)])
        } else if (mockAnalysis.tone === "energetic") {
          setEnergy([Math.min(10, energy[0] + 1)])
        }
      }, 3000)
    }
  }

  const handleFacialAnalysis = () => {
    setIsCameraActive(!isCameraActive)

    if (!isCameraActive) {
      setTimeout(() => {
        const emotions = ["happy", "sad", "neutral", "anxious", "tired"] as const
        const mockFacialAnalysis = {
          emotion: emotions[Math.floor(Math.random() * emotions.length)],
          confidence: Math.random() * 0.3 + 0.7,
        }
        setFacialAnalysis(mockFacialAnalysis)
        setIsCameraActive(false)

        // Adjust mood based on facial analysis
        if (mockFacialAnalysis.emotion === "sad") {
          setMood([Math.max(1, mood[0] - 2)])
        } else if (mockFacialAnalysis.emotion === "happy") {
          setMood([Math.min(10, mood[0] + 1)])
        }
      }, 2000)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    setTimeout(() => {
      const entry: MoodEntry = {
        id: sessionId,
        timestamp: new Date(),
        type: currentSession,
        mood: mood[0],
        energy: energy[0],
        anxiety: anxiety[0],
        sleep: currentSession === "morning" ? sleep[0] : undefined,
        notes,
        voiceAnalysis,
        facialAnalysis,
      }

      setRecentEntries([entry, ...recentEntries])

      let response = ""
      const insights = []

      if (voiceAnalysis) {
        insights.push(`Voice analysis indicates ${voiceAnalysis.tone} emotional state`)
      }
      if (facialAnalysis) {
        insights.push(`Facial expression suggests ${facialAnalysis.emotion} mood`)
      }
      if (realTimeMetrics.stressIndex > 6) {
        insights.push(`Elevated stress levels detected (${realTimeMetrics.stressIndex.toFixed(1)}/10)`)
      }

      switch (escalationLevel) {
        case "severe":
          response = `I'm concerned about your wellbeing. ${insights.join(". ")}. Let me immediately connect you with crisis support and notify your healthcare provider. Your safety is my priority.`
          break
        case "medium":
          response = `I notice you're experiencing some challenges. ${insights.join(". ")}. I recommend a VR healing session or connecting with family support. Would you like me to schedule these for you?`
          break
        case "mild":
          response = `Thank you for sharing how you're feeling. ${insights.join(". ")}. I have personalized coping strategies and breathing exercises that can help improve your mood today.`
          break
        default:
          response = `Wonderful to see you're doing well! ${insights.join(". ")}. Keep maintaining this positive momentum with your daily wellness activities.`
      }

      setAiResponse(response)
      setIsSubmitting(false)

      setTimeout(() => {
        if (escalationLevel === "severe") {
          alert("Emergency protocol activated. Healthcare provider has been notified.")
        }
        // Redirect to the specified URL
        window.open("https://vercelhealth.vercel.app", "_blank")
      }, 2000)
    }, 2000)
  }

  const getMoodEmoji = (value: number) => {
    if (value >= 8) return <Smile className="w-6 h-6 text-green-500" />
    if (value >= 6) return <Meh className="w-6 h-6 text-yellow-500" />
    return <Frown className="w-6 h-6 text-red-500" />
  }

  const getEscalationColor = (level: string) => {
    switch (level) {
      case "severe":
        return "bg-red-500"
      case "medium":
        return "bg-orange-500"
      case "mild":
        return "bg-yellow-500"
      default:
        return "bg-green-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="text-center flex-1">
            <div className="flex items-center justify-center gap-2 mb-4">
              {currentSession === "morning" ? (
                <Sun className="w-8 h-8 text-yellow-500" />
              ) : (
                <Moon className="w-8 h-8 text-blue-500" />
              )}
              <h1 className="text-3xl font-serif font-bold text-gray-800">
                {currentSession === "morning" ? "Good Morning" : "Good Evening"} Check-in
              </h1>
            </div>
            <p className="text-gray-600">How are you feeling today? Your responses help us provide better support.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Mood Entry */}
          <div className="lg:col-span-2">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-teal-600" />
                  {currentSession === "morning" ? "Morning" : "Evening"} Mood Check
                  <Badge variant="secondary" className="ml-auto">
                    Session: {sessionId.slice(-6)}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Real-time Biometrics</h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-red-500">{Math.round(realTimeMetrics.heartRate)}</div>
                      <div className="text-xs text-gray-500">Heart Rate</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-orange-500">{realTimeMetrics.stressIndex.toFixed(1)}</div>
                      <div className="text-xs text-gray-500">Stress Index</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-500">
                        {realTimeMetrics.coherenceScore.toFixed(1)}
                      </div>
                      <div className="text-xs text-gray-500">Coherence</div>
                    </div>
                  </div>
                </div>

                {/* Mood Slider */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-medium text-gray-700">Overall Mood</label>
                    <div className="flex items-center gap-2">
                      {getMoodEmoji(mood[0])}
                      <span className="text-lg font-semibold text-gray-800">{mood[0]}/10</span>
                    </div>
                  </div>
                  <Slider value={mood} onValueChange={setMood} max={10} min={1} step={1} className="w-full" />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Very Low</span>
                    <span>Excellent</span>
                  </div>
                </div>

                {/* Energy Slider */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-medium text-gray-700">Energy Level</label>
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      <span className="text-lg font-semibold text-gray-800">{energy[0]}/10</span>
                    </div>
                  </div>
                  <Slider value={energy} onValueChange={setEnergy} max={10} min={1} step={1} className="w-full" />
                </div>

                {/* Anxiety Slider */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-medium text-gray-700">Anxiety Level</label>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-orange-500" />
                      <span className="text-lg font-semibold text-gray-800">{anxiety[0]}/10</span>
                    </div>
                  </div>
                  <Slider value={anxiety} onValueChange={setAnxiety} max={10} min={1} step={1} className="w-full" />
                </div>

                {/* Sleep Quality (Morning only) */}
                {currentSession === "morning" && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-medium text-gray-700">Sleep Quality</label>
                      <div className="flex items-center gap-2">
                        <Moon className="w-4 h-4 text-blue-500" />
                        <span className="text-lg font-semibold text-gray-800">{sleep[0]}/10</span>
                      </div>
                    </div>
                    <Slider value={sleep} onValueChange={setSleep} max={10} min={1} step={1} className="w-full" />
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  {/* Voice Input */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-3 block">Voice Analysis</label>
                    <Button
                      onClick={handleVoiceRecording}
                      variant={isRecording ? "destructive" : "outline"}
                      className="w-full flex items-center gap-2"
                    >
                      {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      {isRecording ? "Stop Recording" : "Voice Check-in"}
                    </Button>
                    {isRecording && (
                      <div className="flex items-center gap-2 text-red-500 mt-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-sm">Analyzing voice patterns...</span>
                      </div>
                    )}
                    {voiceAnalysis && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <strong>Voice Analysis:</strong> {voiceAnalysis.tone} tone detected (
                          {Math.round(voiceAnalysis.confidence * 100)}% confidence)
                        </p>
                        {voiceAnalysis.transcript && (
                          <p className="text-xs text-blue-600 mt-1 italic">"{voiceAnalysis.transcript}"</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Facial Analysis */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-3 block">Facial Expression</label>
                    <Button
                      onClick={handleFacialAnalysis}
                      variant={isCameraActive ? "destructive" : "outline"}
                      className="w-full flex items-center gap-2"
                    >
                      {isCameraActive ? <Eye className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                      {isCameraActive ? "Analyzing..." : "Facial Scan"}
                    </Button>
                    {isCameraActive && (
                      <div className="flex items-center gap-2 text-blue-500 mt-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-sm">Detecting facial expressions...</span>
                      </div>
                    )}
                    {facialAnalysis && (
                      <div className="mt-3 p-3 bg-green-50 rounded-lg">
                        <p className="text-sm text-green-800">
                          <strong>Expression:</strong> {facialAnalysis.emotion} detected (
                          {Math.round(facialAnalysis.confidence * 100)}% confidence)
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-3 block">Additional Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="How are you feeling? What's on your mind today? Any specific concerns or positive moments?"
                    className="w-full p-3 border border-gray-200 rounded-lg resize-none h-24 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-3"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing AI Analysis...
                    </div>
                  ) : (
                    "Submit Comprehensive Check-in"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Escalation Status */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-gray-600" />
                  Support Level
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-3 h-3 rounded-full ${getEscalationColor(escalationLevel)} animate-pulse`}></div>
                  <span className="font-medium capitalize">
                    {escalationLevel === "none" ? "Good" : escalationLevel}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {escalationLevel === "severe" && "🚨 Immediate support recommended"}
                  {escalationLevel === "medium" && "⚠️ Additional support available"}
                  {escalationLevel === "mild" && "💡 Light support suggested"}
                  {escalationLevel === "none" && "✅ You're doing great!"}
                </p>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-teal-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => (window.location.href = "/vr-rooms")}
                >
                  <Headphones className="w-4 h-4 mr-2" />
                  VR Healing Session
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => (window.location.href = "/chat")}
                >
                  <Brain className="w-4 h-4 mr-2" />
                  Talk to SwasthAI
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => (window.location.href = "/family")}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Connect Family
                </Button>
                {escalationLevel === "severe" && (
                  <Button className="w-full bg-red-500 hover:bg-red-600 text-white animate-pulse">
                    <Phone className="w-4 h-4 mr-2" />
                    Emergency Support
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Recent Trend */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Recent Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {recentEntries.slice(0, 3).map((entry, index) => (
                    <div key={entry.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{entry.type === "morning" ? "🌅 Morning" : "🌙 Evening"}</span>
                      <div className="flex items-center gap-2">
                        {getMoodEmoji(entry.mood)}
                        <span className="font-medium">{entry.mood}/10</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  variant="link"
                  className="w-full mt-3 p-0"
                  onClick={() => (window.location.href = "/dashboard")}
                >
                  View Full Analytics →
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Response */}
        {aiResponse && (
          <Card className="mt-6 bg-gradient-to-r from-teal-50 to-emerald-50 border-teal-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-2">SwasthAI Comprehensive Analysis</h3>
                  <p className="text-gray-700 leading-relaxed">{aiResponse}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {escalationLevel === "severe" && (
                      <>
                        <Button size="sm" className="bg-red-500 hover:bg-red-600">
                          <Phone className="w-4 h-4 mr-1" />
                          Call Doctor Now
                        </Button>
                        <Button size="sm" variant="outline">
                          <Video className="w-4 h-4 mr-1" />
                          Emergency Chat
                        </Button>
                      </>
                    )}
                    {escalationLevel === "medium" && (
                      <>
                        <Button size="sm" onClick={() => (window.location.href = "/vr-rooms")}>
                          <Headphones className="w-4 h-4 mr-1" />
                          VR Healing
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => (window.location.href = "/family")}>
                          <Heart className="w-4 h-4 mr-1" />
                          Family Support
                        </Button>
                      </>
                    )}
                    {escalationLevel === "mild" && (
                      <Button size="sm" onClick={() => (window.location.href = "/chat")}>
                        <Brain className="w-4 h-4 mr-1" />
                        Coping Strategies
                      </Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => (window.location.href = "/neural-music")}>
                      <Headphones className="w-4 h-4 mr-1" />
                      Adaptive Music
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
