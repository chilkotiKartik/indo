"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dumbbell, Target, Play, Calendar, TrendingUp, Heart } from "lucide-react"

export default function FitnessMentorsPage() {
  const [selectedMentor, setSelectedMentor] = useState(null)
  const [activeWorkout, setActiveWorkout] = useState(false)

  const mentors = [
    {
      id: 1,
      name: "Alex Thunder",
      specialty: "HIIT & Strength",
      experience: "8 years",
      rating: 4.9,
      avatar: "/fitness-trainer-alex.png",
      personality: "Motivational and energetic",
      approach: "High-intensity workouts with recovery focus",
      clients: 1247,
      successRate: 94,
    },
    {
      id: 2,
      name: "Maya Zen",
      specialty: "Yoga & Mindfulness",
      experience: "12 years",
      rating: 4.8,
      avatar: "/yoga-instructor-maya.png",
      personality: "Calm and nurturing",
      approach: "Gentle movement with mental wellness",
      clients: 892,
      successRate: 97,
    },
    {
      id: 3,
      name: "Carlos Power",
      specialty: "Rehabilitation",
      experience: "15 years",
      rating: 4.9,
      avatar: "/physical-therapist-carlos.png",
      personality: "Patient and encouraging",
      approach: "Recovery-focused adaptive training",
      clients: 634,
      successRate: 96,
    },
  ]

  const workoutPlans = [
    {
      name: "Healing Strength",
      duration: "30 min",
      intensity: "Low-Medium",
      focus: "Joint mobility & core strength",
      exercises: 8,
      mentor: "Carlos Power",
    },
    {
      name: "Mindful Movement",
      duration: "45 min",
      intensity: "Low",
      focus: "Flexibility & stress relief",
      exercises: 12,
      mentor: "Maya Zen",
    },
    {
      name: "Energy Boost",
      duration: "25 min",
      intensity: "Medium-High",
      focus: "Cardio & endurance",
      exercises: 10,
      mentor: "Alex Thunder",
    },
  ]

  const achievements = [
    { name: "First Week Complete", icon: "🎯", unlocked: true },
    { name: "Consistency Champion", icon: "🏆", unlocked: true },
    { name: "Strength Builder", icon: "💪", unlocked: false },
    { name: "Mindful Mover", icon: "🧘", unlocked: true },
    { name: "Recovery Master", icon: "🌟", unlocked: false },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-coral-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Dumbbell className="h-8 w-8 text-teal-600" />
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-600 to-coral-500 bg-clip-text text-transparent">
              AI Fitness Mentors
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Personalized fitness coaching adapted for your healing journey
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="border-2 border-teal-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Your Fitness Journey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-teal-600">12</div>
                <p className="text-sm text-gray-600">Workouts Completed</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-coral-500">85%</div>
                <p className="text-sm text-gray-600">Weekly Goal</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-golden-500">247</div>
                <p className="text-sm text-gray-600">Active Minutes</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">+15%</div>
                <p className="text-sm text-gray-600">Strength Gain</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="mentors" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="mentors">AI Mentors</TabsTrigger>
            <TabsTrigger value="workouts">Workouts</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="mentors" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mentors.map((mentor) => (
                <Card key={mentor.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="text-center">
                    <img
                      src={mentor.avatar || "/placeholder.svg"}
                      alt={mentor.name}
                      className="w-20 h-20 rounded-full mx-auto mb-4"
                    />
                    <CardTitle className="text-xl">{mentor.name}</CardTitle>
                    <CardDescription>{mentor.specialty}</CardDescription>
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-medium">{mentor.rating}</span>
                      <span className="text-gray-500">({mentor.clients} clients)</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Experience:</span>
                        <span className="font-medium">{mentor.experience}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Success Rate:</span>
                        <span className="font-medium text-green-600">{mentor.successRate}%</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">
                        <strong>Personality:</strong> {mentor.personality}
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Approach:</strong> {mentor.approach}
                      </p>
                    </div>

                    <Button className="w-full bg-teal-600 hover:bg-teal-700" onClick={() => setSelectedMentor(mentor)}>
                      Choose {mentor.name}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="workouts" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {workoutPlans.map((workout, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      {workout.name}
                    </CardTitle>
                    <CardDescription>with {workout.mentor}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Duration:</span>
                        <div className="font-medium">{workout.duration}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Intensity:</span>
                        <div className="font-medium">{workout.intensity}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Focus:</span>
                        <div className="font-medium">{workout.focus}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Exercises:</span>
                        <div className="font-medium">{workout.exercises}</div>
                      </div>
                    </div>

                    <Button className="w-full bg-coral-500 hover:bg-coral-600" onClick={() => setActiveWorkout(true)}>
                      <Play className="h-4 w-4 mr-2" />
                      Start Workout
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Health Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Cardiovascular Health</span>
                        <span className="text-sm font-medium">78%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Strength & Endurance</span>
                        <span className="text-sm font-medium">65%</span>
                      </div>
                      <Progress value={65} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Flexibility</span>
                        <span className="text-sm font-medium">82%</span>
                      </div>
                      <Progress value={82} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Mental Wellness</span>
                        <span className="text-sm font-medium">89%</span>
                      </div>
                      <Progress value={89} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Weekly Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-7 gap-2">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                        <div key={day} className="text-center">
                          <div className="text-xs text-gray-600 mb-1">{day}</div>
                          <div className={`h-8 rounded ${index < 5 ? "bg-teal-200" : "bg-gray-100"}`}></div>
                          <div className="text-xs mt-1">{index < 5 ? "✓" : ""}</div>
                        </div>
                      ))}
                    </div>

                    <div className="text-center pt-4">
                      <div className="text-2xl font-bold text-teal-600">5/7</div>
                      <div className="text-sm text-gray-600">Days Active This Week</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <Card
                  key={index}
                  className={`${achievement.unlocked ? "border-golden-300 bg-golden-50" : "border-gray-200 bg-gray-50"}`}
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{achievement.icon}</div>
                    <h3 className="font-semibold mb-2">{achievement.name}</h3>
                    <Badge className={achievement.unlocked ? "bg-golden-500 text-white" : "bg-gray-400 text-white"}>
                      {achievement.unlocked ? "Unlocked" : "Locked"}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
