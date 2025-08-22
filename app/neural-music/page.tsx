"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import {
  Music,
  Play,
  Pause,
  Volume2,
  Heart,
  Activity,
  Waves,
  Settings,
  Headphones,
  Zap,
  Target,
  BarChart3,
} from "lucide-react"

interface BiometricData {
  heartRate: number
  stressLevel: number
  relaxationIndex: number
  breathingRate: number
  skinConductance: number
  timestamp: Date
}

interface MusicParameters {
  tempo: number // BPM
  key: string
  mode: "major" | "minor" | "dorian" | "mixolydian"
  harmony: "simple" | "complex" | "ambient"
  rhythm: "steady" | "syncopated" | "flowing"
  instruments: string[]
  volume: number
  reverb: number
  lowPass: number
}

interface TherapyMode {
  id: string
  name: string
  description: string
  targetHeartRate: number
  targetStress: number
  musicStyle: "calming" | "energizing" | "focusing" | "meditative"
  adaptationSpeed: number
  color: string
}

interface MusicSession {
  id: string
  startTime: Date
  duration: number
  mode: string
  biometricJourney: BiometricData[]
  musicEvolution: MusicParameters[]
  effectiveness: number
  notes: string
}

export default function NeuralMusicPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentBiometrics, setCurrentBiometrics] = useState<BiometricData>({
    heartRate: 78,
    stressLevel: 6.5,
    relaxationIndex: 3.5,
    breathingRate: 16,
    skinConductance: 4.2,
    timestamp: new Date(),
  })

  const [currentMusic, setCurrentMusic] = useState<MusicParameters>({
    tempo: 72,
    key: "C",
    mode: "major",
    harmony: "simple",
    rhythm: "steady",
    instruments: ["piano", "strings", "ambient"],
    volume: 0.7,
    reverb: 0.4,
    lowPass: 0.3,
  })

  const [selectedMode, setSelectedMode] = useState<TherapyMode>({
    id: "calm",
    name: "Deep Calm",
    description: "Reduce anxiety and promote deep relaxation",
    targetHeartRate: 65,
    targetStress: 2,
    musicStyle: "calming",
    adaptationSpeed: 0.5,
    color: "bg-teal-500",
  })

  const [sessionActive, setSessionActive] = useState(false)
  const [sessionDuration, setSessionDuration] = useState(0)
  const [biometricHistory, setBiometricHistory] = useState<BiometricData[]>([])
  const [musicHistory, setMusicHistory] = useState<MusicParameters[]>([])
  const [adaptationIntensity, setAdaptationIntensity] = useState([75])
  const [musicVolume, setMusicVolume] = useState([70])

  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorsRef = useRef<OscillatorNode[]>([])
  const gainNodeRef = useRef<GainNode | null>(null)

  const therapyModes: TherapyMode[] = [
    {
      id: "calm",
      name: "Deep Calm",
      description: "Reduce anxiety and promote deep relaxation",
      targetHeartRate: 65,
      targetStress: 2,
      musicStyle: "calming",
      adaptationSpeed: 0.5,
      color: "bg-teal-500",
    },
    {
      id: "energize",
      name: "Gentle Energy",
      description: "Combat depression with uplifting rhythms",
      targetHeartRate: 85,
      targetStress: 4,
      musicStyle: "energizing",
      adaptationSpeed: 0.7,
      color: "bg-yellow-500",
    },
    {
      id: "focus",
      name: "Mental Clarity",
      description: "Enhance concentration and cognitive function",
      targetHeartRate: 75,
      targetStress: 3,
      musicStyle: "focusing",
      adaptationSpeed: 0.6,
      color: "bg-purple-500",
    },
    {
      id: "meditate",
      name: "Transcendent Peace",
      description: "Deep meditation and spiritual connection",
      targetHeartRate: 60,
      targetStress: 1,
      musicStyle: "meditative",
      adaptationSpeed: 0.3,
      color: "bg-indigo-500",
    },
  ]

  const [sessions, setSessions] = useState<MusicSession[]>([
    {
      id: "1",
      startTime: new Date(Date.now() - 3 * 60 * 60 * 1000),
      duration: 1200, // 20 minutes
      mode: "Deep Calm",
      biometricJourney: [],
      musicEvolution: [],
      effectiveness: 92,
      notes: "Excellent response to adaptive tempo reduction. Heart rate decreased from 85 to 62 BPM.",
    },
  ])

  // Simulate biometric monitoring and music adaptation
  useEffect(() => {
    if (sessionActive) {
      const interval = setInterval(() => {
        setSessionDuration((prev) => prev + 1)

        // Simulate biometric changes based on music therapy
        const newBiometrics = simulateBiometricResponse()
        setCurrentBiometrics(newBiometrics)
        setBiometricHistory((prev) => [...prev.slice(-59), newBiometrics])

        // Adapt music based on biometrics
        const adaptedMusic = adaptMusicToState(newBiometrics)
        setCurrentMusic(adaptedMusic)
        setMusicHistory((prev) => [...prev.slice(-59), adaptedMusic])

        // Update audio synthesis
        updateAudioSynthesis(adaptedMusic)
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [sessionActive, selectedMode, adaptationIntensity])

  const simulateBiometricResponse = (): BiometricData => {
    const { targetHeartRate, targetStress } = selectedMode
    const adaptationRate = (adaptationIntensity[0] / 100) * 0.1

    // Gradually move toward target values
    const newHeartRate = currentBiometrics.heartRate + (targetHeartRate - currentBiometrics.heartRate) * adaptationRate
    const newStressLevel =
      currentBiometrics.stressLevel + (targetStress - currentBiometrics.stressLevel) * adaptationRate

    return {
      heartRate: Math.max(50, Math.min(120, newHeartRate + (Math.random() - 0.5) * 2)),
      stressLevel: Math.max(0, Math.min(10, newStressLevel + (Math.random() - 0.5) * 0.5)),
      relaxationIndex: Math.max(0, Math.min(10, 10 - newStressLevel + (Math.random() - 0.5) * 0.3)),
      breathingRate: Math.max(8, Math.min(25, 12 + (newStressLevel - 5) * 2 + (Math.random() - 0.5))),
      skinConductance: Math.max(1, Math.min(10, 5 - newStressLevel * 0.5 + (Math.random() - 0.5) * 0.5)),
      timestamp: new Date(),
    }
  }

  const adaptMusicToState = (biometrics: BiometricData): MusicParameters => {
    const { heartRate, stressLevel, relaxationIndex } = biometrics
    const { musicStyle, adaptationSpeed } = selectedMode

    // Calculate target tempo based on desired heart rate entrainment
    let targetTempo = selectedMode.targetHeartRate * 0.8 // Slightly slower than heart rate

    // Adjust based on current state
    if (stressLevel > 7) targetTempo = Math.max(50, targetTempo - 10)
    if (relaxationIndex > 8) targetTempo = Math.max(45, targetTempo - 5)

    // Gradually adapt current music parameters
    const newTempo = currentMusic.tempo + (targetTempo - currentMusic.tempo) * adaptationSpeed * 0.1

    // Adapt harmony complexity based on stress
    const harmony = stressLevel > 6 ? "simple" : stressLevel > 3 ? "ambient" : "complex"

    // Adapt key and mode based on emotional state
    const mode = stressLevel > 5 ? "minor" : relaxationIndex > 7 ? "dorian" : "major"

    // Adapt instruments based on therapy style
    let instruments = ["piano"]
    switch (musicStyle) {
      case "calming":
        instruments = ["piano", "strings", "ambient", "nature"]
        break
      case "energizing":
        instruments = ["piano", "guitar", "light-percussion", "synth"]
        break
      case "focusing":
        instruments = ["piano", "minimal-synth", "white-noise"]
        break
      case "meditative":
        instruments = ["singing-bowls", "ambient", "drone", "chimes"]
        break
    }

    return {
      tempo: Math.round(newTempo),
      key: currentMusic.key, // Keep key stable for now
      mode,
      harmony,
      rhythm: stressLevel > 6 ? "steady" : "flowing",
      instruments,
      volume: musicVolume[0] / 100,
      reverb: relaxationIndex > 6 ? 0.7 : 0.4,
      lowPass: stressLevel > 5 ? 0.6 : 0.3,
    }
  }

  const updateAudioSynthesis = (musicParams: MusicParameters) => {
    if (!audioContextRef.current || !isPlaying) return

    // Update gain node volume
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.setValueAtTime(musicParams.volume * 0.3, audioContextRef.current.currentTime)
    }

    // Update oscillator frequencies based on tempo and key
    oscillatorsRef.current.forEach((osc, index) => {
      if (osc) {
        const baseFreq = getFrequencyForKey(musicParams.key, index)
        const tempoModulation = 1 + (musicParams.tempo - 60) / 600 // Slight frequency modulation based on tempo
        osc.frequency.setValueAtTime(baseFreq * tempoModulation, audioContextRef.current!.currentTime)
      }
    })
  }

  const getFrequencyForKey = (key: string, harmonicIndex: number): number => {
    const keyFrequencies: { [key: string]: number } = {
      C: 261.63,
      D: 293.66,
      E: 329.63,
      F: 349.23,
      G: 392.0,
      A: 440.0,
      B: 493.88,
    }

    const baseFreq = keyFrequencies[key] || 261.63
    const harmonics = [1, 1.25, 1.5, 2] // Major chord ratios
    return baseFreq * (harmonics[harmonicIndex] || 1)
  }

  const startMusicSession = async () => {
    try {
      // Initialize Web Audio API
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      gainNodeRef.current = audioContextRef.current.createGain()
      gainNodeRef.current.connect(audioContextRef.current.destination)

      // Create oscillators for harmonic content
      oscillatorsRef.current = []
      for (let i = 0; i < 4; i++) {
        const osc = audioContextRef.current.createOscillator()
        osc.type = "sine"
        osc.frequency.setValueAtTime(getFrequencyForKey(currentMusic.key, i), audioContextRef.current.currentTime)

        const oscGain = audioContextRef.current.createGain()
        oscGain.gain.setValueAtTime(0.1 / (i + 1), audioContextRef.current.currentTime) // Decreasing volume for harmonics

        osc.connect(oscGain)
        oscGain.connect(gainNodeRef.current)
        osc.start()

        oscillatorsRef.current.push(osc)
      }

      setIsPlaying(true)
      setSessionActive(true)
      setSessionDuration(0)
      setBiometricHistory([currentBiometrics])
      setMusicHistory([currentMusic])
    } catch (error) {
      console.error("Error starting audio:", error)
    }
  }

  const stopMusicSession = () => {
    // Stop all oscillators
    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop()
      } catch (e) {
        // Oscillator might already be stopped
      }
    })
    oscillatorsRef.current = []

    // Close audio context
    if (audioContextRef.current) {
      audioContextRef.current.close()
      audioContextRef.current = null
    }

    setIsPlaying(false)
    setSessionActive(false)

    // Save session data
    const newSession: MusicSession = {
      id: Date.now().toString(),
      startTime: new Date(Date.now() - sessionDuration * 1000),
      duration: sessionDuration,
      mode: selectedMode.name,
      biometricJourney: biometricHistory,
      musicEvolution: musicHistory,
      effectiveness: calculateEffectiveness(),
      notes: generateSessionNotes(),
    }

    setSessions((prev) => [newSession, ...prev])
  }

  const calculateEffectiveness = (): number => {
    if (biometricHistory.length < 2) return 50

    const initial = biometricHistory[0]
    const final = biometricHistory[biometricHistory.length - 1]

    const heartRateImprovement =
      Math.abs(final.heartRate - selectedMode.targetHeartRate) <
      Math.abs(initial.heartRate - selectedMode.targetHeartRate)
    const stressImprovement = final.stressLevel < initial.stressLevel
    const relaxationImprovement = final.relaxationIndex > initial.relaxationIndex

    let score = 0
    if (heartRateImprovement) score += 35
    if (stressImprovement) score += 35
    if (relaxationImprovement) score += 30

    return Math.min(100, score + Math.random() * 20) // Add some variance
  }

  const generateSessionNotes = (): string => {
    const initial = biometricHistory[0]
    const final = biometricHistory[biometricHistory.length - 1]

    const hrChange = final.heartRate - initial.heartRate
    const stressChange = final.stressLevel - initial.stressLevel

    return `Heart rate ${hrChange > 0 ? "increased" : "decreased"} by ${Math.abs(hrChange).toFixed(1)} BPM. Stress level ${stressChange > 0 ? "increased" : "decreased"} by ${Math.abs(stressChange).toFixed(1)} points. Music adapted ${musicHistory.length} times during session.`
  }

  const getBiometricColor = (value: number, type: "heartRate" | "stress" | "relaxation") => {
    switch (type) {
      case "heartRate":
        if (value < 60) return "text-blue-600"
        if (value < 80) return "text-green-600"
        if (value < 100) return "text-yellow-600"
        return "text-red-600"
      case "stress":
        if (value < 3) return "text-green-600"
        if (value < 6) return "text-yellow-600"
        return "text-red-600"
      case "relaxation":
        if (value > 7) return "text-green-600"
        if (value > 4) return "text-yellow-600"
        return "text-red-600"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-gray-800 mb-2">Neural Music Adaptation Engine</h1>
          <p className="text-lg text-gray-600">AI-powered music therapy that adapts to your biometric state</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Music Controls & Visualization */}
          <div className="lg:col-span-2 space-y-6">
            {/* Music Player */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Music className="w-5 h-5 text-purple-500" />
                  Neural Music Player
                  {isPlaying && <Badge className="bg-green-500 text-white animate-pulse">Adapting</Badge>}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Current Music Parameters */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">{currentMusic.tempo}</p>
                      <p className="text-sm text-gray-600">BPM</p>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{currentMusic.key}</p>
                      <p className="text-sm text-gray-600">Key</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600 capitalize">{currentMusic.mode}</p>
                      <p className="text-sm text-gray-600">Mode</p>
                    </div>
                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <p className="text-2xl font-bold text-orange-600 capitalize">{currentMusic.harmony}</p>
                      <p className="text-sm text-gray-600">Harmony</p>
                    </div>
                  </div>

                  {/* Instruments */}
                  <div>
                    <p className="text-sm font-medium mb-2">Active Instruments:</p>
                    <div className="flex flex-wrap gap-2">
                      {currentMusic.instruments.map((instrument, index) => (
                        <Badge key={index} variant="outline" className="capitalize">
                          {instrument.replace("-", " ")}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap gap-3">
                    {!isPlaying ? (
                      <Button onClick={startMusicSession} className="bg-green-500 hover:bg-green-600 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Start Neural Music
                      </Button>
                    ) : (
                      <Button onClick={stopMusicSession} className="bg-red-500 hover:bg-red-600 text-white">
                        <Pause className="w-4 h-4 mr-2" />
                        Stop Session
                      </Button>
                    )}

                    <Button variant="outline" className="bg-white/50">
                      <Volume2 className="w-4 h-4 mr-2" />
                      Audio Settings
                    </Button>

                    <Button variant="outline" className="bg-white/50">
                      <Settings className="w-4 h-4 mr-2" />
                      Advanced
                    </Button>
                  </div>

                  {/* Session Progress */}
                  {sessionActive && (
                    <div className="p-4 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Session Progress</span>
                        <span className="text-sm text-gray-600">
                          {Math.floor(sessionDuration / 60)}:{(sessionDuration % 60).toString().padStart(2, "0")}
                        </span>
                      </div>
                      <Progress value={(sessionDuration / 1200) * 100} className="h-2" />
                      <p className="text-xs text-gray-600 mt-1">Target: 20 minutes for optimal adaptation</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Biometric Visualization */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-teal-500" />
                  Real-time Biometric Response
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Heart Rate Chart */}
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Heart className="w-4 h-4 text-red-500" />
                      <span className="font-medium">Heart Rate</span>
                    </div>
                    <div className="text-center">
                      <p
                        className={`text-3xl font-bold ${getBiometricColor(currentBiometrics.heartRate, "heartRate")}`}
                      >
                        {Math.round(currentBiometrics.heartRate)}
                      </p>
                      <p className="text-sm text-gray-600">BPM</p>
                      <div className="mt-2">
                        <Progress value={((currentBiometrics.heartRate - 50) / 70) * 100} className="h-2" />
                        <p className="text-xs text-gray-500 mt-1">Target: {selectedMode.targetHeartRate} BPM</p>
                      </div>
                    </div>
                  </div>

                  {/* Stress Level */}
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="w-4 h-4 text-orange-500" />
                      <span className="font-medium">Stress Level</span>
                    </div>
                    <div className="text-center">
                      <p className={`text-3xl font-bold ${getBiometricColor(currentBiometrics.stressLevel, "stress")}`}>
                        {currentBiometrics.stressLevel.toFixed(1)}
                      </p>
                      <p className="text-sm text-gray-600">/10</p>
                      <div className="mt-2">
                        <Progress value={currentBiometrics.stressLevel * 10} className="h-2" />
                        <p className="text-xs text-gray-500 mt-1">Target: {selectedMode.targetStress}/10</p>
                      </div>
                    </div>
                  </div>

                  {/* Relaxation Index */}
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Waves className="w-4 h-4 text-teal-500" />
                      <span className="font-medium">Relaxation</span>
                    </div>
                    <div className="text-center">
                      <p
                        className={`text-3xl font-bold ${getBiometricColor(currentBiometrics.relaxationIndex, "relaxation")}`}
                      >
                        {currentBiometrics.relaxationIndex.toFixed(1)}
                      </p>
                      <p className="text-sm text-gray-600">/10</p>
                      <div className="mt-2">
                        <Progress value={currentBiometrics.relaxationIndex * 10} className="h-2" />
                        <p className="text-xs text-gray-500 mt-1">Higher is better</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Metrics */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-lg font-semibold">{Math.round(currentBiometrics.breathingRate)}</p>
                    <p className="text-sm text-gray-600">Breaths/min</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-lg font-semibold">{currentBiometrics.skinConductance.toFixed(1)}</p>
                    <p className="text-sm text-gray-600">Skin Conductance</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Adaptation Controls */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-gray-500" />
                  Adaptation Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium">Adaptation Intensity</label>
                    <span className="text-sm text-gray-600">{adaptationIntensity[0]}%</span>
                  </div>
                  <Slider
                    value={adaptationIntensity}
                    onValueChange={setAdaptationIntensity}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <p className="text-xs text-gray-500 mt-1">How quickly music adapts to biometric changes</p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium">Music Volume</label>
                    <span className="text-sm text-gray-600">{musicVolume[0]}%</span>
                  </div>
                  <Slider value={musicVolume} onValueChange={setMusicVolume} max={100} step={5} className="w-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Therapy Modes & Sessions */}
          <div className="space-y-6">
            {/* Therapy Modes */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-500" />
                  Therapy Modes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {therapyModes.map((mode) => (
                    <div
                      key={mode.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-all ${
                        selectedMode.id === mode.id
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-200 hover:border-purple-300"
                      }`}
                      onClick={() => setSelectedMode(mode)}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-3 h-3 rounded-full ${mode.color}`} />
                        <h4 className="font-medium text-sm">{mode.name}</h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{mode.description}</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-gray-500">Target HR:</span>
                          <span className="font-medium ml-1">{mode.targetHeartRate}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Target Stress:</span>
                          <span className="font-medium ml-1">{mode.targetStress}/10</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Current Session Stats */}
            {sessionActive && (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-500" />
                    Session Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">{biometricHistory.length}</p>
                        <p className="text-sm text-gray-600">Data Points</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">{musicHistory.length}</p>
                        <p className="text-sm text-gray-600">Adaptations</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Progress to Target</p>
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between text-xs">
                            <span>Heart Rate</span>
                            <span>
                              {Math.round(currentBiometrics.heartRate)} / {selectedMode.targetHeartRate}
                            </span>
                          </div>
                          <Progress
                            value={Math.max(
                              0,
                              100 - Math.abs(currentBiometrics.heartRate - selectedMode.targetHeartRate) * 2,
                            )}
                            className="h-2"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-xs">
                            <span>Stress Level</span>
                            <span>
                              {currentBiometrics.stressLevel.toFixed(1)} / {selectedMode.targetStress}
                            </span>
                          </div>
                          <Progress
                            value={Math.max(
                              0,
                              100 - Math.abs(currentBiometrics.stressLevel - selectedMode.targetStress) * 10,
                            )}
                            className="h-2"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Session History */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Headphones className="w-5 h-5 text-purple-500" />
                  Session History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sessions.map((session) => (
                    <div key={session.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-medium">{session.mode}</p>
                        <Badge className="bg-green-100 text-green-700">
                          {Math.round(session.effectiveness)}% effective
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                        <div>
                          <span className="text-gray-500">Duration:</span>
                          <span className="font-medium ml-1">{Math.floor(session.duration / 60)}m</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Adaptations:</span>
                          <span className="font-medium ml-1">{session.musicEvolution.length}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 italic">"{session.notes}"</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {session.startTime.toLocaleDateString()} at {session.startTime.toLocaleTimeString()}
                      </p>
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
