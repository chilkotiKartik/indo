"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Mic,
  MicOff,
  Camera,
  CameraOff,
  Heart,
  Brain,
  Volume2,
  AlertTriangle,
  CheckCircle,
  Activity,
  Waves,
} from "lucide-react"

interface EmotionState {
  emotion: string
  confidence: number
  intensity: number
  timestamp: Date
}

interface VoiceMetrics {
  pitch: number
  tone: string
  energy: number
  speechRate: number
  pauses: number
}

interface FacialMetrics {
  happiness: number
  sadness: number
  anger: number
  fear: number
  surprise: number
  neutral: number
}

export default function EmotionSensingPage() {
  const [isVoiceActive, setIsVoiceActive] = useState(false)
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [isAIResponding, setIsAIResponding] = useState(false)
  const [currentEmotion, setCurrentEmotion] = useState<EmotionState>({
    emotion: "neutral",
    confidence: 0.8,
    intensity: 3,
    timestamp: new Date(),
  })
  const [voiceMetrics, setVoiceMetrics] = useState<VoiceMetrics>({
    pitch: 150,
    tone: "neutral",
    energy: 0.5,
    speechRate: 120,
    pauses: 2,
  })
  const [facialMetrics, setFacialMetrics] = useState<FacialMetrics>({
    happiness: 0.3,
    sadness: 0.1,
    anger: 0.05,
    fear: 0.15,
    surprise: 0.1,
    neutral: 0.3,
  })
  const [emotionHistory, setEmotionHistory] = useState<EmotionState[]>([])
  const [aiResponse, setAiResponse] = useState("")
  const [isListening, setIsListening] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const recognitionRef = useRef<any>(null)

  // Simulated emotion detection (in real app, this would use MediaPipe and speech analysis)
  const simulateEmotionDetection = () => {
    const emotions = ["calm", "anxious", "sad", "happy", "stressed", "peaceful"]
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)]
    const confidence = 0.7 + Math.random() * 0.3
    const intensity = Math.floor(Math.random() * 10) + 1

    const newEmotion: EmotionState = {
      emotion: randomEmotion,
      confidence,
      intensity,
      timestamp: new Date(),
    }

    setCurrentEmotion(newEmotion)
    setEmotionHistory((prev) => [...prev.slice(-9), newEmotion])

    // Update voice metrics
    setVoiceMetrics({
      pitch: 100 + Math.random() * 200,
      tone: randomEmotion === "stressed" ? "tense" : randomEmotion === "sad" ? "low" : "normal",
      energy: Math.random(),
      speechRate: 80 + Math.random() * 80,
      pauses: Math.floor(Math.random() * 5),
    })

    // Update facial metrics based on emotion
    const baseFacial = { happiness: 0.1, sadness: 0.1, anger: 0.05, fear: 0.1, surprise: 0.05, neutral: 0.6 }
    if (randomEmotion === "happy") baseFacial.happiness = 0.8
    if (randomEmotion === "sad") baseFacial.sadness = 0.7
    if (randomEmotion === "anxious") baseFacial.fear = 0.6
    if (randomEmotion === "stressed") baseFacial.anger = 0.4

    setFacialMetrics(baseFacial)

    // Generate AI response
    generateAIResponse(randomEmotion, intensity)
  }

  const generateAIResponse = (emotion: string, intensity: number) => {
    setIsAIResponding(true)

    const responses = {
      anxious: [
        "I can sense you're feeling anxious. Let's take a slow, deep breath together.",
        "I'm here with you. Would you like to try a calming breathing exercise?",
        "I notice some tension in your voice. Let's work through this together.",
      ],
      sad: [
        "I hear the sadness in your voice. It's okay to feel this way.",
        "You're not alone in this. I'm here to support you through this difficult time.",
        "Your feelings are valid. Would you like to talk about what's troubling you?",
      ],
      stressed: [
        "I can detect stress in your voice patterns. Let's slow things down.",
        "Take a moment to breathe. I'm going to guide you through a relaxation technique.",
        "I notice elevated stress markers. Let's create some calm together.",
      ],
      calm: [
        "I can sense your peaceful state. This is wonderful progress.",
        "Your voice sounds calm and centered. How are you feeling right now?",
        "I'm detecting positive emotional patterns. Keep up the great work.",
      ],
      happy: [
        "I can hear the joy in your voice! This is beautiful to witness.",
        "Your happiness is radiating through. What's bringing you this joy?",
        "I love hearing this positive energy from you. Tell me more!",
      ],
    }

    const emotionResponses = responses[emotion as keyof typeof responses] || responses.calm
    const response = emotionResponses[Math.floor(Math.random() * emotionResponses.length)]

    setTimeout(() => {
      setAiResponse(response)
      setIsAIResponding(false)
    }, 1500)
  }

  const startVoiceDetection = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      setIsVoiceActive(true)
      setIsListening(true)

      // Start emotion detection simulation
      const interval = setInterval(simulateEmotionDetection, 3000)

      // Cleanup function
      return () => {
        clearInterval(interval)
        stream.getTracks().forEach((track) => track.stop())
      }
    } catch (error) {
      console.error("Error accessing microphone:", error)
    }
  }

  const stopVoiceDetection = () => {
    setIsVoiceActive(false)
    setIsListening(false)
  }

  const startCameraDetection = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsCameraActive(true)
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
    }
  }

  const stopCameraDetection = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach((track) => track.stop())
      videoRef.current.srcObject = null
    }
    setIsCameraActive(false)
  }

  const getEmotionColor = (emotion: string) => {
    const colors = {
      calm: "bg-teal-500",
      anxious: "bg-orange-500",
      sad: "bg-blue-500",
      happy: "bg-yellow-500",
      stressed: "bg-red-500",
      peaceful: "bg-green-500",
      neutral: "bg-gray-500",
    }
    return colors[emotion as keyof typeof colors] || "bg-gray-500"
  }

  const getIntensityLevel = (intensity: number) => {
    if (intensity <= 3) return { label: "Low", color: "text-green-600" }
    if (intensity <= 6) return { label: "Moderate", color: "text-yellow-600" }
    return { label: "High", color: "text-red-600" }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-gray-800 mb-2">AI Emotion Sensing</h1>
          <p className="text-lg text-gray-600">Real-time voice and expression analysis for emotional support</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Controls & Camera */}
          <div className="space-y-6">
            {/* Control Panel */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-teal-600" />
                  Sensing Controls
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col gap-3">
                  <Button
                    onClick={isVoiceActive ? stopVoiceDetection : startVoiceDetection}
                    className={`w-full ${
                      isVoiceActive ? "bg-red-500 hover:bg-red-600" : "bg-teal-500 hover:bg-teal-600"
                    } text-white`}
                  >
                    {isVoiceActive ? (
                      <>
                        <MicOff className="w-4 h-4 mr-2" />
                        Stop Voice Analysis
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4 mr-2" />
                        Start Voice Analysis
                      </>
                    )}
                  </Button>

                  <Button
                    onClick={isCameraActive ? stopCameraDetection : startCameraDetection}
                    className={`w-full ${
                      isCameraActive ? "bg-red-500 hover:bg-red-600" : "bg-coral-500 hover:bg-coral-600"
                    } text-white`}
                  >
                    {isCameraActive ? (
                      <>
                        <CameraOff className="w-4 h-4 mr-2" />
                        Stop Camera Analysis
                      </>
                    ) : (
                      <>
                        <Camera className="w-4 h-4 mr-2" />
                        Start Camera Analysis
                      </>
                    )}
                  </Button>
                </div>

                {(isVoiceActive || isCameraActive) && (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <Activity className="w-4 h-4 animate-pulse" />
                    AI Analysis Active
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Camera Feed */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-coral-500" />
                  Expression Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <video ref={videoRef} autoPlay muted className="w-full h-48 bg-gray-100 rounded-lg object-cover" />
                  <canvas ref={canvasRef} className="hidden" />
                  {!isCameraActive && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
                      <div className="text-center text-gray-500">
                        <Camera className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-sm">Camera not active</p>
                      </div>
                    </div>
                  )}
                </div>

                {isCameraActive && (
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Happiness</span>
                      <span>{Math.round(facialMetrics.happiness * 100)}%</span>
                    </div>
                    <Progress value={facialMetrics.happiness * 100} className="h-2" />

                    <div className="flex justify-between text-sm">
                      <span>Sadness</span>
                      <span>{Math.round(facialMetrics.sadness * 100)}%</span>
                    </div>
                    <Progress value={facialMetrics.sadness * 100} className="h-2" />

                    <div className="flex justify-between text-sm">
                      <span>Anxiety</span>
                      <span>{Math.round(facialMetrics.fear * 100)}%</span>
                    </div>
                    <Progress value={facialMetrics.fear * 100} className="h-2" />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Middle Column - Current State */}
          <div className="space-y-6">
            {/* Current Emotion State */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  Current Emotional State
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div
                  className={`w-24 h-24 rounded-full ${getEmotionColor(currentEmotion.emotion)} mx-auto mb-4 flex items-center justify-center animate-pulse`}
                >
                  <span className="text-white font-bold text-lg capitalize">{currentEmotion.emotion}</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Confidence</p>
                    <Progress value={currentEmotion.confidence * 100} className="h-3" />
                    <p className="text-xs text-gray-500 mt-1">{Math.round(currentEmotion.confidence * 100)}%</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">Intensity</p>
                    <div className="flex items-center gap-2">
                      <Progress value={(currentEmotion.intensity / 10) * 100} className="h-3 flex-1" />
                      <Badge className={getIntensityLevel(currentEmotion.intensity).color}>
                        {getIntensityLevel(currentEmotion.intensity).label}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Voice Metrics */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Waves className="w-5 h-5 text-blue-500" />
                  Voice Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Pitch</p>
                    <p className="text-lg font-semibold">{Math.round(voiceMetrics.pitch)} Hz</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Tone</p>
                    <Badge variant="outline" className="capitalize">
                      {voiceMetrics.tone}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Energy</p>
                    <Progress value={voiceMetrics.energy * 100} className="h-2 mt-1" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Speech Rate</p>
                    <p className="text-lg font-semibold">{Math.round(voiceMetrics.speechRate)} WPM</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Pauses Detected</p>
                  <div className="flex gap-1 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-4 h-4 rounded ${i < voiceMetrics.pauses ? "bg-orange-400" : "bg-gray-200"}`}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Response */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-green-500" />
                  AI Response
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isAIResponding ? (
                  <div className="flex items-center gap-2 text-gray-500">
                    <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
                    AI is analyzing and responding...
                  </div>
                ) : aiResponse ? (
                  <div className="space-y-3">
                    <p className="text-gray-700 italic">"{aiResponse}"</p>
                    <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                      <Volume2 className="w-4 h-4 mr-2" />
                      Play Voice Response
                    </Button>
                  </div>
                ) : (
                  <p className="text-gray-500">Start voice analysis to receive AI support...</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - History & Insights */}
          <div className="space-y-6">
            {/* Emotion History */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-500" />
                  Emotion Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {emotionHistory.length === 0 ? (
                    <p className="text-gray-500 text-sm">No emotion data yet...</p>
                  ) : (
                    emotionHistory
                      .slice()
                      .reverse()
                      .map((emotion, index) => (
                        <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                          <div className={`w-3 h-3 rounded-full ${getEmotionColor(emotion.emotion)}`} />
                          <div className="flex-1">
                            <p className="text-sm font-medium capitalize">{emotion.emotion}</p>
                            <p className="text-xs text-gray-500">{emotion.timestamp.toLocaleTimeString()}</p>
                          </div>
                          <Badge size="sm" className={getIntensityLevel(emotion.intensity).color}>
                            {emotion.intensity}/10
                          </Badge>
                        </div>
                      ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Caregiver Alerts */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  Caregiver Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {currentEmotion.intensity > 7 ? (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center gap-2 text-red-700">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="font-medium">High Intensity Alert</span>
                      </div>
                      <p className="text-sm text-red-600 mt-1">
                        Patient showing high emotional intensity. Consider intervention.
                      </p>
                    </div>
                  ) : currentEmotion.emotion === "anxious" && currentEmotion.intensity > 5 ? (
                    <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center gap-2 text-orange-700">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="font-medium">Anxiety Detected</span>
                      </div>
                      <p className="text-sm text-orange-600 mt-1">
                        Patient experiencing moderate anxiety. AI support active.
                      </p>
                    </div>
                  ) : (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 text-green-700">
                        <CheckCircle className="w-4 h-4" />
                        <span className="font-medium">Stable State</span>
                      </div>
                      <p className="text-sm text-green-600 mt-1">Patient emotional state is within normal range.</p>
                    </div>
                  )}

                  <Button size="sm" className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                    View Full Caregiver Dashboard
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button size="sm" className="w-full bg-teal-500 hover:bg-teal-600 text-white">
                  Start Breathing Exercise
                </Button>
                <Button size="sm" className="w-full bg-coral-500 hover:bg-coral-600 text-white">
                  Open VR Healing Room
                </Button>
                <Button size="sm" className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                  Play Adaptive Music
                </Button>
                <Button size="sm" className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                  Connect to Family
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
