"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Brain, BookOpen, TrendingUp, Lightbulb, Target, Clock, Heart, Zap, Sun, Activity, Users } from "lucide-react"

interface MoodEntry {
  id: string
  date: Date
  mood: number // 1-10 scale
  energy: number // 1-10 scale
  anxiety: number // 1-10 scale
  emotions: string[]
  triggers: string[]
  copingStrategies: string[]
  activities: string[]
  sleep: number // hours
  weather: string
  notes: string
  aiInsights: string[]
}

interface PersonalTrigger {
  id: string
  name: string
  frequency: number
  severity: number
  category: "environmental" | "social" | "physical" | "emotional" | "situational"
  identifiedDate: Date
  copingStrategies: string[]
  effectiveness: number
}

interface CopingStrategy {
  id: string
  name: string
  category: "breathing" | "physical" | "cognitive" | "social" | "creative"
  effectiveness: number
  usageCount: number
  personalizedNotes: string
  bestTimeToUse: string[]
  triggers: string[]
}

interface CognitiveTwin {
  id: string
  learningLevel: number // 0-100, how much the AI has learned about the user
  personalityProfile: {
    introversion: number
    stressResponse: string
    preferredCoping: string[]
    communicationStyle: string
    motivationFactors: string[]
  }
  patterns: {
    moodCycles: string[]
    triggerPatterns: string[]
    effectiveInterventions: string[]
    timeBasedPatterns: string[]
  }
  predictions: {
    riskPeriods: string[]
    recommendedActions: string[]
    personalizedPrompts: string[]
  }
  lastUpdated: Date
}

export default function CognitiveTwinPage() {
  const [currentMood, setCurrentMood] = useState(7)
  const [currentEnergy, setCurrentEnergy] = useState(6)
  const [currentAnxiety, setCurrentAnxiety] = useState(3)
  const [journalEntry, setJournalEntry] = useState("")
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([])
  const [selectedActivities, setSelectedActivities] = useState<string[]>([])

  const [cognitiveTwin, setCognitiveTwin] = useState<CognitiveTwin>({
    id: "user-twin-1",
    learningLevel: 73,
    personalityProfile: {
      introversion: 6.5,
      stressResponse: "withdrawal-then-action",
      preferredCoping: ["breathing", "nature", "music"],
      communicationStyle: "supportive-gentle",
      motivationFactors: ["progress-tracking", "small-wins", "family-connection"],
    },
    patterns: {
      moodCycles: ["Monday-blues", "afternoon-energy-dip", "weekend-anxiety"],
      triggerPatterns: ["work-stress-cascade", "social-overwhelm", "weather-sensitivity"],
      effectiveInterventions: ["morning-meditation", "evening-journaling", "music-therapy"],
      timeBasedPatterns: ["better-mornings", "challenging-evenings", "weekend-recovery"],
    },
    predictions: {
      riskPeriods: ["Sunday evenings", "Mid-week stress peaks", "Weather changes"],
      recommendedActions: ["Preemptive breathing exercises", "Social connection", "Nature exposure"],
      personalizedPrompts: [
        "How did your morning routine affect your energy today?",
        "What small win can you celebrate right now?",
        "Which coping strategy felt most natural today?",
      ],
    },
    lastUpdated: new Date(),
  })

  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([
    {
      id: "1",
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      mood: 6,
      energy: 5,
      anxiety: 7,
      emotions: ["anxious", "hopeful"],
      triggers: ["work deadline", "family call"],
      copingStrategies: ["deep breathing", "music"],
      activities: ["work", "exercise", "reading"],
      sleep: 6.5,
      weather: "rainy",
      notes: "Challenging day but ended on a positive note with family time.",
      aiInsights: [
        "Work deadlines consistently trigger anxiety - consider time management strategies",
        "Family calls appear to improve mood - schedule more regular check-ins",
      ],
    },
    {
      id: "2",
      date: new Date(Date.now() - 48 * 60 * 60 * 1000),
      mood: 8,
      energy: 7,
      anxiety: 3,
      emotions: ["content", "energized"],
      triggers: [],
      copingStrategies: ["morning walk", "meditation"],
      activities: ["exercise", "socializing", "creative work"],
      sleep: 8,
      weather: "sunny",
      notes: "Great day! Morning routine really set a positive tone.",
      aiInsights: [
        "8+ hours of sleep correlates with significantly better mood",
        "Morning exercise appears to be your most effective mood booster",
      ],
    },
  ])

  const [personalTriggers, setPersonalTriggers] = useState<PersonalTrigger[]>([
    {
      id: "1",
      name: "Work Deadlines",
      frequency: 8,
      severity: 7,
      category: "situational",
      identifiedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      copingStrategies: ["time blocking", "breathing exercises", "break tasks down"],
      effectiveness: 6.5,
    },
    {
      id: "2",
      name: "Social Overwhelm",
      frequency: 5,
      severity: 6,
      category: "social",
      identifiedDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
      copingStrategies: ["quiet time", "nature walks", "journaling"],
      effectiveness: 8,
    },
    {
      id: "3",
      name: "Weather Changes",
      frequency: 6,
      severity: 4,
      category: "environmental",
      identifiedDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
      copingStrategies: ["light therapy", "indoor activities", "warm drinks"],
      effectiveness: 7,
    },
  ])

  const [copingStrategies, setCopingStrategies] = useState<CopingStrategy[]>([
    {
      id: "1",
      name: "4-7-8 Breathing",
      category: "breathing",
      effectiveness: 8.5,
      usageCount: 24,
      personalizedNotes: "Most effective when used proactively, before stress peaks",
      bestTimeToUse: ["morning", "before meetings", "bedtime"],
      triggers: ["work stress", "anxiety", "insomnia"],
    },
    {
      id: "2",
      name: "Nature Walk",
      category: "physical",
      effectiveness: 9,
      usageCount: 18,
      personalizedNotes: "Consistently your highest-rated intervention. Even 10 minutes helps.",
      bestTimeToUse: ["morning", "lunch break", "after work"],
      triggers: ["overwhelm", "decision fatigue", "low energy"],
    },
    {
      id: "3",
      name: "Gratitude Journaling",
      category: "cognitive",
      effectiveness: 7.5,
      usageCount: 15,
      personalizedNotes: "Works best when you focus on specific details rather than general statements",
      bestTimeToUse: ["evening", "difficult days"],
      triggers: ["negative thinking", "low mood", "comparison"],
    },
  ])

  const emotionOptions = [
    "happy",
    "sad",
    "anxious",
    "calm",
    "energized",
    "tired",
    "frustrated",
    "hopeful",
    "overwhelmed",
    "content",
    "excited",
    "worried",
  ]

  const triggerOptions = [
    "work stress",
    "family issues",
    "health concerns",
    "financial worry",
    "social pressure",
    "weather",
    "lack of sleep",
    "conflict",
    "deadlines",
    "uncertainty",
  ]

  const activityOptions = [
    "work",
    "exercise",
    "socializing",
    "reading",
    "creative work",
    "household tasks",
    "relaxation",
    "learning",
    "entertainment",
    "self-care",
  ]

  // Simulate AI learning and pattern recognition
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate cognitive twin learning and evolution
      setCognitiveTwin((prev) => ({
        ...prev,
        learningLevel: Math.min(100, prev.learningLevel + 0.1),
        lastUpdated: new Date(),
      }))
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [])

  const submitMoodEntry = () => {
    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: new Date(),
      mood: currentMood,
      energy: currentEnergy,
      anxiety: currentAnxiety,
      emotions: selectedEmotions,
      triggers: selectedTriggers,
      copingStrategies: [], // Would be filled based on what user tried
      activities: selectedActivities,
      sleep: 7, // Would come from sleep tracking
      weather: "partly cloudy", // Would come from weather API
      notes: journalEntry,
      aiInsights: generateAIInsights(),
    }

    setMoodHistory((prev) => [newEntry, ...prev])
    updateCognitiveTwin(newEntry)

    // Reset form
    setJournalEntry("")
    setSelectedEmotions([])
    setSelectedTriggers([])
    setSelectedActivities([])
  }

  const generateAIInsights = (): string[] => {
    const insights = []

    // Pattern-based insights
    if (selectedTriggers.includes("work stress") && currentMood < 5) {
      insights.push("Work stress is impacting your mood. Consider using your proven breathing technique.")
    }

    if (currentEnergy < 4 && selectedActivities.includes("exercise")) {
      insights.push("Despite low energy, you exercised - this often leads to mood improvement later.")
    }

    if (selectedEmotions.includes("anxious") && currentAnxiety > 6) {
      insights.push("High anxiety detected. Your nature walk strategy has 90% success rate for this state.")
    }

    // Personalized recommendations based on cognitive twin
    const personalizedInsight =
      cognitiveTwin.predictions.personalizedPrompts[
        Math.floor(Math.random() * cognitiveTwin.predictions.personalizedPrompts.length)
      ]
    insights.push(`Reflection prompt: ${personalizedInsight}`)

    return insights
  }

  const updateCognitiveTwin = (entry: MoodEntry) => {
    // Simulate AI learning from new data
    setCognitiveTwin((prev) => ({
      ...prev,
      learningLevel: Math.min(100, prev.learningLevel + 1),
      patterns: {
        ...prev.patterns,
        // Update patterns based on new entry
        moodCycles: entry.mood < 5 ? [...prev.patterns.moodCycles, "low-mood-pattern"] : prev.patterns.moodCycles,
      },
      lastUpdated: new Date(),
    }))

    // Update trigger frequency and effectiveness
    entry.triggers.forEach((trigger) => {
      setPersonalTriggers((prev) =>
        prev.map((t) =>
          t.name.toLowerCase().includes(trigger.toLowerCase()) ? { ...t, frequency: t.frequency + 1 } : t,
        ),
      )
    })
  }

  const getMoodColor = (mood: number) => {
    if (mood >= 8) return "text-green-600"
    if (mood >= 6) return "text-yellow-600"
    if (mood >= 4) return "text-orange-600"
    return "text-red-600"
  }

  const getCategoryIcon = (category: string) => {
    const icons = {
      environmental: <Sun className="w-4 h-4" />,
      social: <Users className="w-4 h-4" />,
      physical: <Activity className="w-4 h-4" />,
      emotional: <Heart className="w-4 h-4" />,
      situational: <Clock className="w-4 h-4" />,
      breathing: <Zap className="w-4 h-4" />,
      cognitive: <Brain className="w-4 h-4" />,
      creative: <Lightbulb className="w-4 h-4" />,
    }
    return icons[category as keyof typeof icons] || <Target className="w-4 h-4" />
  }

  const toggleSelection = (item: string, list: string[], setter: (list: string[]) => void) => {
    if (list.includes(item)) {
      setter(list.filter((i) => i !== item))
    } else {
      setter([...list, item])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-gray-800 mb-2">AI Cognitive Twin & Mood Journal</h1>
          <p className="text-lg text-gray-600">Your personalized AI companion learning your patterns and triggers</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Mood Entry & Journal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Mood Entry */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  Daily Mood Check-in
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Mood Sliders */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Mood</label>
                    <div className="text-center mb-2">
                      <span className={`text-3xl font-bold ${getMoodColor(currentMood)}`}>{currentMood}</span>
                      <span className="text-gray-500">/10</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={currentMood}
                      onChange={(e) => setCurrentMood(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Energy</label>
                    <div className="text-center mb-2">
                      <span className="text-3xl font-bold text-yellow-600">{currentEnergy}</span>
                      <span className="text-gray-500">/10</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={currentEnergy}
                      onChange={(e) => setCurrentEnergy(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Anxiety</label>
                    <div className="text-center mb-2">
                      <span className="text-3xl font-bold text-orange-600">{currentAnxiety}</span>
                      <span className="text-gray-500">/10</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={currentAnxiety}
                      onChange={(e) => setCurrentAnxiety(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Emotions */}
                <div>
                  <label className="text-sm font-medium mb-2 block">How are you feeling? (Select all that apply)</label>
                  <div className="flex flex-wrap gap-2">
                    {emotionOptions.map((emotion) => (
                      <Badge
                        key={emotion}
                        variant={selectedEmotions.includes(emotion) ? "default" : "outline"}
                        className={`cursor-pointer ${
                          selectedEmotions.includes(emotion) ? "bg-blue-500 text-white" : "hover:bg-blue-50"
                        }`}
                        onClick={() => toggleSelection(emotion, selectedEmotions, setSelectedEmotions)}
                      >
                        {emotion}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Triggers */}
                <div>
                  <label className="text-sm font-medium mb-2 block">What triggered these feelings?</label>
                  <div className="flex flex-wrap gap-2">
                    {triggerOptions.map((trigger) => (
                      <Badge
                        key={trigger}
                        variant={selectedTriggers.includes(trigger) ? "default" : "outline"}
                        className={`cursor-pointer ${
                          selectedTriggers.includes(trigger) ? "bg-red-500 text-white" : "hover:bg-red-50"
                        }`}
                        onClick={() => toggleSelection(trigger, selectedTriggers, setSelectedTriggers)}
                      >
                        {trigger}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Activities */}
                <div>
                  <label className="text-sm font-medium mb-2 block">What did you do today?</label>
                  <div className="flex flex-wrap gap-2">
                    {activityOptions.map((activity) => (
                      <Badge
                        key={activity}
                        variant={selectedActivities.includes(activity) ? "default" : "outline"}
                        className={`cursor-pointer ${
                          selectedActivities.includes(activity) ? "bg-green-500 text-white" : "hover:bg-green-50"
                        }`}
                        onClick={() => toggleSelection(activity, selectedActivities, setSelectedActivities)}
                      >
                        {activity}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Journal Entry */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Journal Entry</label>
                  <Textarea
                    placeholder="How was your day? What's on your mind? Your AI twin learns from every entry..."
                    value={journalEntry}
                    onChange={(e) => setJournalEntry(e.target.value)}
                    className="min-h-24"
                  />
                </div>

                <Button onClick={submitMoodEntry} className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Save Entry & Update AI Twin
                </Button>
              </CardContent>
            </Card>

            {/* Mood History & Patterns */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  Mood Patterns & History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {moodHistory.map((entry) => (
                    <div key={entry.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className={`text-2xl font-bold ${getMoodColor(entry.mood)}`}>{entry.mood}</p>
                            <p className="text-xs text-gray-500">Mood</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-yellow-600">{entry.energy}</p>
                            <p className="text-xs text-gray-500">Energy</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-orange-600">{entry.anxiety}</p>
                            <p className="text-xs text-gray-500">Anxiety</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{entry.date.toLocaleDateString()}</p>
                          <p className="text-xs text-gray-500">{entry.date.toLocaleTimeString()}</p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 mb-3">
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Emotions</p>
                          <div className="flex flex-wrap gap-1">
                            {entry.emotions.map((emotion, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {emotion}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Triggers</p>
                          <div className="flex flex-wrap gap-1">
                            {entry.triggers.map((trigger, index) => (
                              <Badge key={index} variant="outline" className="text-xs bg-red-50">
                                {trigger}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Activities</p>
                          <div className="flex flex-wrap gap-1">
                            {entry.activities.map((activity, index) => (
                              <Badge key={index} variant="outline" className="text-xs bg-green-50">
                                {activity}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      {entry.notes && (
                        <div className="mb-3">
                          <p className="text-sm text-gray-700 italic">"{entry.notes}"</p>
                        </div>
                      )}

                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-xs font-medium text-blue-800 mb-2">AI Insights:</p>
                        {entry.aiInsights.map((insight, index) => (
                          <p key={index} className="text-xs text-blue-700 mb-1">
                            • {insight}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - AI Twin & Insights */}
          <div className="space-y-6">
            {/* Cognitive Twin Status */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-500" />
                  Your AI Cognitive Twin
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center animate-pulse">
                      <Brain className="w-10 h-10 text-white" />
                    </div>
                    <p className="font-semibold">Learning Level</p>
                    <p className="text-2xl font-bold text-purple-600">{Math.round(cognitiveTwin.learningLevel)}%</p>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>AI Understanding</span>
                      <span>{Math.round(cognitiveTwin.learningLevel)}%</span>
                    </div>
                    <Progress value={cognitiveTwin.learningLevel} className="h-3" />
                    <p className="text-xs text-gray-500 mt-1">Your twin learns more about you with each interaction</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Personality Profile</h4>
                    <div className="text-xs space-y-1">
                      <div className="flex justify-between">
                        <span>Introversion:</span>
                        <span>{cognitiveTwin.personalityProfile.introversion}/10</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Stress Response:</span>
                        <span className="capitalize">{cognitiveTwin.personalityProfile.stressResponse}</span>
                      </div>
                      <div>
                        <span>Preferred Coping:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {cognitiveTwin.personalityProfile.preferredCoping.map((coping, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {coping}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500">
                    Last updated: {cognitiveTwin.lastUpdated.toLocaleTimeString()}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Triggers */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-500" />
                  Personal Triggers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {personalTriggers.map((trigger) => (
                    <div key={trigger.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        {getCategoryIcon(trigger.category)}
                        <h4 className="font-medium text-sm">{trigger.name}</h4>
                        <Badge
                          className={`ml-auto text-xs ${
                            trigger.severity > 6
                              ? "bg-red-100 text-red-700"
                              : trigger.severity > 3
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-green-100 text-green-700"
                          }`}
                        >
                          {trigger.severity}/10
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                        <div>
                          <span className="text-gray-500">Frequency:</span>
                          <span className="font-medium ml-1">{trigger.frequency}/10</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Coping Success:</span>
                          <span className="font-medium ml-1">{trigger.effectiveness}/10</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Effective Strategies:</p>
                        <div className="flex flex-wrap gap-1">
                          {trigger.copingStrategies.map((strategy, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {strategy}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Coping Strategies */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-500" />
                  Personalized Coping Strategies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {copingStrategies.map((strategy) => (
                    <div key={strategy.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        {getCategoryIcon(strategy.category)}
                        <h4 className="font-medium text-sm">{strategy.name}</h4>
                        <Badge className="ml-auto bg-green-100 text-green-700 text-xs">
                          {strategy.effectiveness}/10
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2 italic">"{strategy.personalizedNotes}"</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-gray-500">Used:</span>
                          <span className="font-medium ml-1">{strategy.usageCount} times</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Best Time:</span>
                          <span className="font-medium ml-1 capitalize">{strategy.bestTimeToUse[0]}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Predictions */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  AI Predictions & Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Risk Periods</h4>
                    <div className="space-y-1">
                      {cognitiveTwin.predictions.riskPeriods.map((period, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs">
                          <Clock className="w-3 h-3 text-orange-500" />
                          <span>{period}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2">Recommended Actions</h4>
                    <div className="space-y-1">
                      {cognitiveTwin.predictions.recommendedActions.map((action, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs">
                          <Target className="w-3 h-3 text-green-500" />
                          <span>{action}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-sm mb-2 text-blue-800">Today's Personalized Prompt</h4>
                    <p className="text-sm text-blue-700 italic">"{cognitiveTwin.predictions.personalizedPrompts[0]}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
