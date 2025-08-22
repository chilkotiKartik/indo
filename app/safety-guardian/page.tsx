"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AlertTriangle,
  Shield,
  Phone,
  Heart,
  Brain,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"

export default function SafetyGuardianPage() {
  const [currentRiskLevel, setCurrentRiskLevel] = useState("moderate")
  const [interventionActive, setInterventionActive] = useState(false)
  const [emergencyContacts, setEmergencyContacts] = useState([
    { name: "Dr. Sarah Chen", role: "Primary Therapist", phone: "+1-555-0123", available: true },
    { name: "Crisis Hotline", role: "24/7 Support", phone: "988", available: true },
    { name: "Mom - Lisa", role: "Emergency Contact", phone: "+1-555-0456", available: true },
    { name: "Partner - Alex", role: "Support Person", phone: "+1-555-0789", available: false },
  ])

  const [riskFactors] = useState([
    { factor: "Sleep Quality", level: "high", score: 85, trend: "improving" },
    { factor: "Social Isolation", level: "moderate", score: 60, trend: "stable" },
    { factor: "Medication Adherence", level: "low", score: 95, trend: "stable" },
    { factor: "Mood Stability", level: "moderate", score: 70, trend: "declining" },
    { factor: "Stress Levels", level: "high", score: 80, trend: "improving" },
  ])

  const [recentInterventions] = useState([
    {
      id: 1,
      type: "Automated Check-in",
      trigger: "Missed daily mood log",
      action: "Sent gentle reminder + coping video",
      outcome: "Patient responded positively",
      timestamp: "2 hours ago",
      success: true,
    },
    {
      id: 2,
      type: "Crisis Detection",
      trigger: "High-risk keywords detected",
      action: "Immediate therapist notification",
      outcome: "Therapist contacted patient within 15 min",
      timestamp: "1 day ago",
      success: true,
    },
    {
      id: 3,
      type: "Wellness Check",
      trigger: "Unusual activity pattern",
      action: "Family member notified",
      outcome: "Family visit scheduled",
      timestamp: "3 days ago",
      success: true,
    },
  ])

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-green-600 bg-green-50"
      case "moderate":
        return "text-yellow-600 bg-yellow-50"
      case "high":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const handleEmergencyIntervention = () => {
    setInterventionActive(true)
    // Simulate emergency protocol activation
    setTimeout(() => {
      setInterventionActive(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-coral-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Shield className="h-8 w-8 text-teal-600" />
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-600 to-coral-500 bg-clip-text text-transparent">
              Safety Guardian
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            24/7 AI-powered crisis intervention and safety monitoring system
          </p>
        </div>

        {/* Current Status */}
        <Card className="border-2 border-teal-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Current Safety Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div
                  className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${getRiskColor(currentRiskLevel)}`}
                >
                  Risk Level: {currentRiskLevel.toUpperCase()}
                </div>
                <p className="text-sm text-gray-600 mt-2">Based on 24h analysis</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-teal-600">98.5%</div>
                <p className="text-sm text-gray-600">Safety Score</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">Active</div>
                <p className="text-sm text-gray-600">Guardian Status</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="monitoring" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="monitoring">Live Monitoring</TabsTrigger>
            <TabsTrigger value="interventions">Interventions</TabsTrigger>
            <TabsTrigger value="contacts">Emergency Contacts</TabsTrigger>
            <TabsTrigger value="protocols">Safety Protocols</TabsTrigger>
          </TabsList>

          <TabsContent value="monitoring" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Risk Factors */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    Risk Factor Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {riskFactors.map((factor, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{factor.factor}</span>
                        <Badge className={getRiskColor(factor.level)}>{factor.level}</Badge>
                      </div>
                      <Progress value={factor.score} className="h-2" />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Score: {factor.score}/100</span>
                        <span
                          className={
                            factor.trend === "improving"
                              ? "text-green-600"
                              : factor.trend === "declining"
                                ? "text-red-600"
                                : "text-gray-600"
                          }
                        >
                          {factor.trend}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Real-time Monitoring */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Real-time Vitals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-teal-50 rounded-lg">
                      <div className="text-2xl font-bold text-teal-600">72</div>
                      <div className="text-sm text-gray-600">Heart Rate</div>
                      <div className="text-xs text-green-600">Normal</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">7.2</div>
                      <div className="text-sm text-gray-600">Stress Level</div>
                      <div className="text-xs text-yellow-600">Moderate</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">85%</div>
                      <div className="text-sm text-gray-600">Sleep Quality</div>
                      <div className="text-xs text-green-600">Good</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">6.8</div>
                      <div className="text-sm text-gray-600">Mood Score</div>
                      <div className="text-xs text-green-600">Stable</div>
                    </div>
                  </div>

                  <Button
                    onClick={handleEmergencyIntervention}
                    className="w-full bg-red-600 hover:bg-red-700"
                    disabled={interventionActive}
                  >
                    {interventionActive ? "Activating Emergency Protocol..." : "Emergency Intervention"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="interventions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Interventions
                </CardTitle>
                <CardDescription>Automated safety interventions and their outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentInterventions.map((intervention) => (
                    <div key={intervention.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {intervention.success ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600" />
                          )}
                          <span className="font-medium">{intervention.type}</span>
                        </div>
                        <span className="text-sm text-gray-500">{intervention.timestamp}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                        <div>
                          <span className="font-medium text-gray-600">Trigger:</span>
                          <p>{intervention.trigger}</p>
                        </div>
                        <div>
                          <span className="font-medium text-gray-600">Action:</span>
                          <p>{intervention.action}</p>
                        </div>
                        <div>
                          <span className="font-medium text-gray-600">Outcome:</span>
                          <p>{intervention.outcome}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contacts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Emergency Contacts
                </CardTitle>
                <CardDescription>Prioritized contacts for crisis situations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emergencyContacts.map((contact, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <div className="font-medium">{contact.name}</div>
                        <div className="text-sm text-gray-600">{contact.role}</div>
                        <div className="text-sm font-mono">{contact.phone}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          className={contact.available ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}
                        >
                          {contact.available ? "Available" : "Unavailable"}
                        </Badge>
                        <Button size="sm" className="bg-teal-600 hover:bg-teal-700">
                          Call Now
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="protocols" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    Crisis Protocols
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="font-medium text-red-800">Level 1: Immediate Danger</div>
                      <div className="text-sm text-red-600">
                        • Instant therapist notification
                        <br />• Emergency services alert
                        <br />• Family contact within 5 minutes
                      </div>
                    </div>
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="font-medium text-yellow-800">Level 2: High Risk</div>
                      <div className="text-sm text-yellow-600">
                        • Therapist notification within 15 min
                        <br />• Automated coping resources
                        <br />• Increased monitoring frequency
                      </div>
                    </div>
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="font-medium text-blue-800">Level 3: Moderate Risk</div>
                      <div className="text-sm text-blue-600">
                        • Gentle check-in messages
                        <br />• Coping strategy suggestions
                        <br />• Family awareness notification
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Support Network
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-6 bg-gradient-to-r from-teal-50 to-coral-50 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600 mb-2">24/7</div>
                    <div className="text-sm text-gray-600 mb-4">AI Guardian Active</div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-medium">Response Time</div>
                        <div className="text-teal-600">&lt; 30 seconds</div>
                      </div>
                      <div>
                        <div className="font-medium">Success Rate</div>
                        <div className="text-green-600">98.7%</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Crisis Hotline</span>
                      <span className="text-green-600">988</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Text Crisis Line</span>
                      <span className="text-blue-600">Text HOME to 741741</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Emergency Services</span>
                      <span className="text-red-600">911</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
