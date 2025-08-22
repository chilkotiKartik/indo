"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import {
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  Eye,
  Heart,
  Waves,
  Sun,
  TreePine,
  Headphones,
} from "lucide-react"

interface EmotionalState {
  primary: "calm" | "anxious" | "sad" | "energized" | "stressed" | "peaceful"
  intensity: number
  secondary?: string[]
}

interface WorldEnvironment {
  id: string
  name: string
  description: string
  baseScene: "forest" | "beach" | "temple" | "space" | "garden" | "cave"
  adaptiveElements: {
    lighting: { warm: number; cool: number; brightness: number }
    colors: { primary: string; secondary: string; accent: string }
    sounds: { nature: number; ambient: number; music: number }
    movement: { gentle: number; dynamic: number; stillness: number }
  }
  therapeuticFocus: string[]
}

interface GenerativeSession {
  id: string
  startTime: Date
  duration: number
  emotionalJourney: EmotionalState[]
  worldsGenerated: string[]
  effectivenessScore: number
  biometricData?: {
    heartRate: number[]
    stressLevel: number[]
    relaxationIndex: number[]
  }
}

export default function GenerativeWorldsPage() {
  const [currentEmotion, setCurrentEmotion] = useState<EmotionalState>({
    primary: "anxious",
    intensity: 7,
    secondary: ["stressed", "overwhelmed"],
  })
  const [isVRActive, setIsVRActive] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentWorld, setCurrentWorld] = useState<WorldEnvironment | null>(null)
  const [sessionActive, setSessionActive] = useState(false)
  const [sessionDuration, setSessionDuration] = useState(0)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [immersionLevel, setImmersionLevel] = useState([75])
  const [adaptationSpeed, setAdaptationSpeed] = useState([50])

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const audioContextRef = useRef<AudioContext | null>(null)

  const [availableWorlds] = useState<WorldEnvironment[]>([
    {
      id: "adaptive-forest",
      name: "Adaptive Forest Sanctuary",
      description: "Dynamic woodland that responds to your emotional state",
      baseScene: "forest",
      adaptiveElements: {
        lighting: { warm: 0.7, cool: 0.3, brightness: 0.6 },
        colors: { primary: "#2d5a27", secondary: "#8fbc8f", accent: "#ffd700" },
        sounds: { nature: 0.8, ambient: 0.4, music: 0.2 },
        movement: { gentle: 0.9, dynamic: 0.3, stillness: 0.7 },
      },
      therapeuticFocus: ["anxiety", "stress", "grounding"],
    },
    {
      id: "healing-ocean",
      name: "Generative Ocean Realm",
      description: "Evolving seascape with adaptive waves and colors",
      baseScene: "beach",
      adaptiveElements: {
        lighting: { warm: 0.8, cool: 0.6, brightness: 0.7 },
        colors: { primary: "#006994", secondary: "#87ceeb", accent: "#ff7f50" },
        sounds: { nature: 0.9, ambient: 0.6, music: 0.3 },
        movement: { gentle: 0.8, dynamic: 0.6, stillness: 0.5 },
      },
      therapeuticFocus: ["depression", "sadness", "renewal"],
    },
    {
      id: "cosmic-temple",
      name: "Cosmic Meditation Temple",
      description: "Sacred space that shifts with your inner journey",
      baseScene: "temple",
      adaptiveElements: {
        lighting: { warm: 0.5, cool: 0.8, brightness: 0.4 },
        colors: { primary: "#4b0082", secondary: "#dda0dd", accent: "#ffd700" },
        sounds: { nature: 0.2, ambient: 0.9, music: 0.7 },
        movement: { gentle: 0.6, dynamic: 0.2, stillness: 0.9 },
      },
      therapeuticFocus: ["meditation", "spiritual", "transcendence"],
    },
    {
      id: "energy-garden",
      name: "Energizing Botanical Garden",
      description: "Vibrant garden that grows with your positive energy",
      baseScene: "garden",
      adaptiveElements: {
        lighting: { warm: 0.9, cool: 0.4, brightness: 0.8 },
        colors: { primary: "#228b22", secondary: "#98fb98", accent: "#ff69b4" },
        sounds: { nature: 0.7, ambient: 0.5, music: 0.6 },
        movement: { gentle: 0.7, dynamic: 0.8, stillness: 0.4 },
      },
      therapeuticFocus: ["energy", "motivation", "joy"],
    },
  ])

  const [sessions, setSessions] = useState<GenerativeSession[]>([
    {
      id: "1",
      startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
      duration: 900, // 15 minutes
      emotionalJourney: [
        { primary: "anxious", intensity: 8 },
        { primary: "calm", intensity: 4 },
        { primary: "peaceful", intensity: 2 },
      ],
      worldsGenerated: ["adaptive-forest", "healing-ocean"],
      effectivenessScore: 85,
      biometricData: {
        heartRate: [88, 82, 75, 68, 65],
        stressLevel: [8, 6, 4, 3, 2],
        relaxationIndex: [2, 4, 6, 7, 8],
      },
    },
  ])

  // Simulate emotion detection and world generation
  useEffect(() => {
    if (sessionActive) {
      const interval = setInterval(() => {
        setSessionDuration((prev) => prev + 1)

        // Simulate gradual emotional improvement
        setCurrentEmotion((prev) => ({
          ...prev,
          intensity: Math.max(1, prev.intensity - 0.1),
          primary: prev.intensity < 4 ? "peaceful" : prev.primary,
        }))

        // Trigger world regeneration based on emotional changes
        if (sessionDuration % 30 === 0) {
          generateAdaptiveWorld()
        }
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [sessionActive, sessionDuration])

  const generateAdaptiveWorld = () => {
    setIsGenerating(true)

    // Select world based on current emotion
    const suitableWorlds = availableWorlds.filter((world) =>
      world.therapeuticFocus.some((focus) => focus.includes(currentEmotion.primary)),
    )

    const selectedWorld = suitableWorlds[Math.floor(Math.random() * suitableWorlds.length)] || availableWorlds[0]

    // Adapt world parameters based on emotion intensity
    const adaptedWorld = {
      ...selectedWorld,
      adaptiveElements: {
        ...selectedWorld.adaptiveElements,
        lighting: {
          ...selectedWorld.adaptiveElements.lighting,
          brightness: Math.max(0.2, 1 - currentEmotion.intensity / 10),
        },
        colors: {
          ...selectedWorld.adaptiveElements.colors,
          // Warmer colors for anxiety, cooler for sadness
          primary:
            currentEmotion.primary === "anxious"
              ? "#ff8c69"
              : currentEmotion.primary === "sad"
                ? "#4682b4"
                : selectedWorld.adaptiveElements.colors.primary,
        },
        sounds: {
          ...selectedWorld.adaptiveElements.sounds,
          nature: currentEmotion.intensity > 6 ? 0.9 : 0.6,
        },
      },
    }

    setTimeout(() => {
      setCurrentWorld(adaptedWorld)
      setIsGenerating(false)
      renderGenerativeWorld(adaptedWorld)
    }, 2000)
  }

  const renderGenerativeWorld = (world: WorldEnvironment) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Create gradient background based on world colors
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
    gradient.addColorStop(0, world.adaptiveElements.colors.primary)
    gradient.addColorStop(0.5, world.adaptiveElements.colors.secondary)
    gradient.addColorStop(1, world.adaptiveElements.colors.accent)

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Add adaptive elements based on world type
    renderAdaptiveElements(ctx, world, canvas.width, canvas.height)
  }

  const renderAdaptiveElements = (
    ctx: CanvasRenderingContext2D,
    world: WorldEnvironment,
    width: number,
    height: number,
  ) => {
    const { baseScene, adaptiveElements } = world

    switch (baseScene) {
      case "forest":
        renderForestElements(ctx, width, height, adaptiveElements)
        break
      case "beach":
        renderBeachElements(ctx, width, height, adaptiveElements)
        break
      case "temple":
        renderTempleElements(ctx, width, height, adaptiveElements)
        break
      case "garden":
        renderGardenElements(ctx, width, height, adaptiveElements)
        break
    }
  }

  const renderForestElements = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    elements: WorldEnvironment["adaptiveElements"],
  ) => {
    // Draw trees with adaptive movement
    const treeCount = 8 + Math.floor(elements.movement.stillness * 5)
    for (let i = 0; i < treeCount; i++) {
      const x = (width / treeCount) * i + Math.sin(Date.now() / 1000 + i) * elements.movement.gentle * 10
      const treeHeight = height * 0.6 + Math.random() * height * 0.2

      // Tree trunk
      ctx.fillStyle = "#8b4513"
      ctx.fillRect(x - 5, height - treeHeight * 0.3, 10, treeHeight * 0.3)

      // Tree crown with adaptive color
      ctx.beginPath()
      ctx.arc(x, height - treeHeight, 30 + elements.movement.gentle * 20, 0, Math.PI * 2)
      ctx.fillStyle = elements.colors.secondary
      ctx.fill()
    }

    // Add floating particles for magical effect
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * width
      const y = Math.random() * height
      const size = 2 + Math.random() * 3

      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + elements.lighting.brightness * 0.4})`
      ctx.fill()
    }
  }

  const renderBeachElements = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    elements: WorldEnvironment["adaptiveElements"],
  ) => {
    // Draw waves with adaptive movement
    const waveCount = 5
    for (let i = 0; i < waveCount; i++) {
      ctx.beginPath()
      ctx.strokeStyle = elements.colors.accent
      ctx.lineWidth = 3 + elements.movement.dynamic * 5

      const waveY = height * 0.7 + i * 20
      for (let x = 0; x < width; x += 10) {
        const y = waveY + Math.sin((x + Date.now() / 200) / 50) * elements.movement.gentle * 15
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }

    // Add sun/moon based on lighting
    const celestialY = height * 0.2
    const celestialX = width * 0.8
    ctx.beginPath()
    ctx.arc(celestialX, celestialY, 40, 0, Math.PI * 2)
    ctx.fillStyle = elements.lighting.warm > 0.5 ? "#ffd700" : "#f0f8ff"
    ctx.fill()
  }

  const renderTempleElements = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    elements: WorldEnvironment["adaptiveElements"],
  ) => {
    // Draw temple pillars
    const pillarCount = 4
    for (let i = 0; i < pillarCount; i++) {
      const x = (width / (pillarCount + 1)) * (i + 1)
      const pillarHeight = height * 0.8

      ctx.fillStyle = elements.colors.primary
      ctx.fillRect(x - 15, height - pillarHeight, 30, pillarHeight)

      // Add glow effect
      const gradient = ctx.createRadialGradient(x, height - pillarHeight / 2, 0, x, height - pillarHeight / 2, 50)
      gradient.addColorStop(0, `rgba(255, 255, 255, ${elements.lighting.brightness * 0.5})`)
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)")
      ctx.fillStyle = gradient
      ctx.fillRect(x - 50, height - pillarHeight, 100, pillarHeight)
    }

    // Add floating orbs
    for (let i = 0; i < 10; i++) {
      const x = Math.random() * width
      const y = Math.random() * height * 0.6
      const size = 5 + Math.random() * 10

      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(221, 160, 221, ${0.4 + elements.lighting.brightness * 0.4})`
      ctx.fill()
    }
  }

  const renderGardenElements = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    elements: WorldEnvironment["adaptiveElements"],
  ) => {
    // Draw flowers with adaptive colors
    const flowerCount = 15 + Math.floor(elements.movement.dynamic * 10)
    for (let i = 0; i < flowerCount; i++) {
      const x = Math.random() * width
      const y = height * 0.6 + Math.random() * height * 0.4
      const size = 8 + Math.random() * 12

      // Flower petals
      for (let petal = 0; petal < 6; petal++) {
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate((petal * Math.PI) / 3)
        ctx.beginPath()
        ctx.ellipse(0, -size, size / 3, size, 0, 0, Math.PI * 2)
        ctx.fillStyle = elements.colors.accent
        ctx.fill()
        ctx.restore()
      }

      // Flower center
      ctx.beginPath()
      ctx.arc(x, y, size / 3, 0, Math.PI * 2)
      ctx.fillStyle = elements.colors.primary
      ctx.fill()
    }

    // Add butterflies
    for (let i = 0; i < 5; i++) {
      const x = Math.random() * width
      const y = Math.random() * height * 0.5
      const wingSize = 8

      ctx.fillStyle = elements.colors.secondary
      ctx.beginPath()
      ctx.ellipse(x - wingSize / 2, y, wingSize / 2, wingSize, 0, 0, Math.PI * 2)
      ctx.ellipse(x + wingSize / 2, y, wingSize / 2, wingSize, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const startVRSession = () => {
    setSessionActive(true)
    setSessionDuration(0)
    generateAdaptiveWorld()

    // Initialize WebXR if available
    if (navigator.xr) {
      navigator.xr.isSessionSupported("immersive-vr").then((supported) => {
        if (supported) {
          setIsVRActive(true)
        }
      })
    }
  }

  const endVRSession = () => {
    setSessionActive(false)
    setIsVRActive(false)

    // Save session data
    const newSession: GenerativeSession = {
      id: Date.now().toString(),
      startTime: new Date(Date.now() - sessionDuration * 1000),
      duration: sessionDuration,
      emotionalJourney: [currentEmotion],
      worldsGenerated: currentWorld ? [currentWorld.id] : [],
      effectivenessScore: Math.max(20, 100 - currentEmotion.intensity * 10),
    }

    setSessions((prev) => [newSession, ...prev])
  }

  const getEmotionColor = (emotion: string) => {
    const colors = {
      calm: "bg-teal-500",
      anxious: "bg-orange-500",
      sad: "bg-blue-500",
      energized: "bg-yellow-500",
      stressed: "bg-red-500",
      peaceful: "bg-green-500",
    }
    return colors[emotion as keyof typeof colors] || "bg-gray-500"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-gray-800 mb-2">Generative Coping Worlds</h1>
          <p className="text-lg text-gray-600">AI-powered immersive environments that adapt to your emotions</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - World Canvas & Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main World Canvas */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  {currentWorld ? currentWorld.name : "Generative World Canvas"}
                  {isVRActive && <Badge className="bg-green-500 text-white">VR Active</Badge>}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <canvas
                    ref={canvasRef}
                    width={800}
                    height={400}
                    className="w-full h-64 md:h-80 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg border-2 border-purple-200"
                  />

                  {isGenerating && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg">
                      <div className="text-center text-white">
                        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                        <p className="font-medium">Generating adaptive world...</p>
                        <p className="text-sm opacity-80">Responding to your emotional state</p>
                      </div>
                    </div>
                  )}

                  {!sessionActive && !currentWorld && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <Eye className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-2">Ready to Generate</p>
                        <p className="text-sm">Start a session to create your personalized world</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* World Controls */}
                <div className="flex flex-wrap gap-3 mt-4">
                  {!sessionActive ? (
                    <Button onClick={startVRSession} className="bg-purple-500 hover:bg-purple-600 text-white">
                      <Play className="w-4 h-4 mr-2" />
                      Start Generative Session
                    </Button>
                  ) : (
                    <Button onClick={endVRSession} className="bg-red-500 hover:bg-red-600 text-white">
                      <Pause className="w-4 h-4 mr-2" />
                      End Session
                    </Button>
                  )}

                  <Button onClick={() => setAudioEnabled(!audioEnabled)} variant="outline" className="bg-white/50">
                    {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </Button>

                  <Button variant="outline" className="bg-white/50">
                    <Maximize className="w-4 h-4 mr-2" />
                    Fullscreen VR
                  </Button>

                  <Button onClick={generateAdaptiveWorld} variant="outline" className="bg-white/50">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Regenerate
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Adaptation Controls */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-gray-500" />
                  Adaptive Controls
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium">Immersion Level</label>
                    <span className="text-sm text-gray-600">{immersionLevel[0]}%</span>
                  </div>
                  <Slider
                    value={immersionLevel}
                    onValueChange={setImmersionLevel}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium">Adaptation Speed</label>
                    <span className="text-sm text-gray-600">{adaptationSpeed[0]}%</span>
                  </div>
                  <Slider
                    value={adaptationSpeed}
                    onValueChange={setAdaptationSpeed}
                    max={100}
                    step={10}
                    className="w-full"
                  />
                </div>

                {sessionActive && (
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-purple-600">{Math.floor(sessionDuration / 60)}</p>
                      <p className="text-sm text-gray-600">Minutes</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{currentEmotion.intensity.toFixed(1)}</p>
                      <p className="text-sm text-gray-600">Intensity</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">
                        {currentWorld ? "1" : "0"}/{availableWorlds.length}
                      </p>
                      <p className="text-sm text-gray-600">Worlds</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Emotion State & Available Worlds */}
          <div className="space-y-6">
            {/* Current Emotional State */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  Emotional State
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div
                    className={`w-20 h-20 rounded-full ${getEmotionColor(currentEmotion.primary)} mx-auto mb-3 flex items-center justify-center animate-pulse`}
                  >
                    <span className="text-white font-bold capitalize">{currentEmotion.primary}</span>
                  </div>
                  <p className="text-lg font-semibold capitalize">{currentEmotion.primary}</p>
                  <p className="text-sm text-gray-600">Intensity: {currentEmotion.intensity.toFixed(1)}/10</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Stress Level</span>
                      <span>{Math.round(currentEmotion.intensity * 10)}%</span>
                    </div>
                    <Progress value={currentEmotion.intensity * 10} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Relaxation</span>
                      <span>{Math.round((10 - currentEmotion.intensity) * 10)}%</span>
                    </div>
                    <Progress value={(10 - currentEmotion.intensity) * 10} className="h-2" />
                  </div>
                </div>

                {currentEmotion.secondary && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-600 mb-2">Secondary emotions:</p>
                    <div className="flex flex-wrap gap-1">
                      {currentEmotion.secondary.map((emotion, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {emotion}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Available Worlds */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  Available Worlds
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {availableWorlds.map((world) => (
                    <div
                      key={world.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-all ${
                        currentWorld?.id === world.id
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-200 hover:border-purple-300"
                      }`}
                      onClick={() => {
                        setCurrentWorld(world)
                        renderGenerativeWorld(world)
                      }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {world.baseScene === "forest" && <TreePine className="w-4 h-4 text-green-500" />}
                        {world.baseScene === "beach" && <Waves className="w-4 h-4 text-blue-500" />}
                        {world.baseScene === "temple" && <Sun className="w-4 h-4 text-purple-500" />}
                        {world.baseScene === "garden" && <Sun className="w-4 h-4 text-yellow-500" />}
                        <h4 className="font-medium text-sm">{world.name}</h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{world.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {world.therapeuticFocus.map((focus, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {focus}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Session History */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Headphones className="w-5 h-5 text-teal-500" />
                  Recent Sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sessions.map((session) => (
                    <div key={session.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-medium">
                          {Math.floor(session.duration / 60)}m {session.duration % 60}s
                        </p>
                        <Badge className="bg-green-100 text-green-700">{session.effectivenessScore}% effective</Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">
                        {session.startTime.toLocaleDateString()} at {session.startTime.toLocaleTimeString()}
                      </p>
                      <div className="flex gap-1">
                        {session.worldsGenerated.map((worldId, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {availableWorlds.find((w) => w.id === worldId)?.name.split(" ")[0]}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
