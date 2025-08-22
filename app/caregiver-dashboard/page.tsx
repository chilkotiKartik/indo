"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  AlertTriangle,
  Heart,
  Activity,
  Phone,
  MessageCircle,
  Users,
  TrendingDown,
  TrendingUp,
  Clock,
  Shield,
  Zap,
  Brain,
  Eye,
  Bell,
  Settings,
  FileText,
  Video,
  Calendar,
} from "lucide-react"

interface Patient {
  id: string
  name: string
  age: number
  condition: string
  riskLevel: "low" | "medium" | "high" | "critical"
  lastSeen: Date
  currentMood: number
  heartRate: number
  stressLevel: number
  sleepHours: number
  medicationCompliance: number
  recentAlerts: Alert[]
  trends: {
    mood: "improving" | "stable" | "declining"
    anxiety: "improving" | "stable" | "declining"
    engagement: "improving" | "stable" | "declining"
  }
  assignedCaregiver: string
  emergencyContact: string
  lastIntervention: Date
}

interface Alert {
  id: string
  patientId: string
  type: "crisis" | "warning" | "info" | "medication" | "appointment"
  severity: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  timestamp: Date
  status: "active" | "acknowledged" | "resolved"
  suggestedActions: string[]
  triggerData?: {
    keywords?: string[]
    biometrics?: { heartRate?: number; stressLevel?: number }
    behaviorChanges?: string[]
  }
}

interface Intervention {
  id: string
  patientId: string
  type: "call" | "message" | "visit" | "medication" | "therapy" | "emergency"
  description: string
  timestamp: Date
  outcome: "successful" | "partial" | "unsuccessful" | "pending"
  notes: string
  followUpRequired: boolean
}

export default function CaregiverDashboardPage() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null)
  const [alertFilter, setAlertFilter] = useState<"all" | "critical" | "high" | "active">("all")
  const [timeRange, setTimeRange] = useState<"24h" | "7d" | "30d">("24h")

  const [patients, setPatients] = useState<Patient[]>([
    {
      id: "1",
      name: "Sarah Chen",
      age: 34,
      condition: "Anxiety Disorder",
      riskLevel: "medium",
      lastSeen: new Date(Date.now() - 15 * 60 * 1000),
      currentMood: 4,
      heartRate: 88,
      stressLevel: 7,
      sleepHours: 5.5,
      medicationCompliance: 85,
      recentAlerts: [],
      trends: { mood: "declining", anxiety: "stable", engagement: "improving" },
      assignedCaregiver: "Dr. Emily Watson",
      emergencyContact: "Michael Chen (Husband)",
      lastIntervention: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: "2",
      name: "Michael Rodriguez",
      age: 45,
      condition: "Depression",
      riskLevel: "high",
      lastSeen: new Date(Date.now() - 3 * 60 * 60 * 1000),
      currentMood: 2,
      heartRate: 95,
      stressLevel: 8,
      sleepHours: 4,
      medicationCompliance: 60,
      recentAlerts: [],
      trends: { mood: "declining", anxiety: "declining", engagement: "declining" },
      assignedCaregiver: "Dr. James Wilson",
      emergencyContact: "Maria Rodriguez (Sister)",
      lastIntervention: new Date(Date.now() - 6 * 60 * 60 * 1000),
    },
    {
      id: "3",
      name: "Emily Watson",
      age: 28,
      condition: "PTSD",
      riskLevel: "critical",
      lastSeen: new Date(Date.now() - 45 * 60 * 1000),
      currentMood: 1,
      heartRate: 110,
      stressLevel: 9,
      sleepHours: 3,
      medicationCompliance: 40,
      recentAlerts: [],
      trends: { mood: "declining", anxiety: "declining", engagement: "declining" },
      assignedCaregiver: "Dr. Sarah Kim",
      emergencyContact: "David Watson (Father)",
      lastIntervention: new Date(Date.now() - 30 * 60 * 1000),
    },
    {
      id: "4",
      name: "David Kim",
      age: 52,
      condition: "Bipolar Disorder",
      riskLevel: "low",
      lastSeen: new Date(Date.now() - 10 * 60 * 1000),
      currentMood: 7,
      heartRate: 72,
      stressLevel: 3,
      sleepHours: 8,
      medicationCompliance: 95,
      recentAlerts: [],
      trends: { mood: "improving", anxiety: "improving", engagement: "stable" },
      assignedCaregiver: "Dr. Lisa Park",
      emergencyContact: "Jennifer Kim (Wife)",
      lastIntervention: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
  ])

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      patientId: "3",
      type: "crisis",
      severity: "critical",
      title: "Crisis Keywords Detected",
      description: "Patient expressed: 'I can't take this anymore' and 'want to give up'",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      status: "active",
      suggestedActions: [
        "Immediate phone call",
        "Connect to crisis counselor",
        "Alert emergency contact",
        "Consider emergency services",
      ],
      triggerData: {
        keywords: ["can't take this", "give up", "hopeless"],
        biometrics: { heartRate: 110, stressLevel: 9 },
      },
    },
    {
      id: "2",
      patientId: "2",
      type: "warning",
      severity: "high",
      title: "Mood Decline Alert",
      description: "Mood dropped from 6 to 2 over 48 hours. Medication compliance at 60%.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: "acknowledged",
      suggestedActions: ["Check medication adherence", "Schedule therapy session", "Family outreach"],
      triggerData: {
        behaviorChanges: ["mood decline", "low medication compliance", "reduced engagement"],
      },
    },
    {
      id: "3",
      patientId: "1",
      type: "warning",
      severity: "medium",
      title: "Sleep Pattern Disruption",
      description: "Sleep decreased to 5.5 hours. Stress level elevated to 7/10.",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      status: "active",
      suggestedActions: ["Sleep hygiene counseling", "Stress management techniques", "Monitor closely"],
    },
    {
      id: "4",
      patientId: "4",
      type: "info",
      severity: "low",
      title: "Positive Progress",
      description: "Mood improved to 7/10. Medication compliance at 95%. Excellent engagement.",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      status: "resolved",
      suggestedActions: ["Continue current treatment", "Positive reinforcement", "Maintain routine"],
    },
  ])

  const [interventions, setInterventions] = useState<Intervention[]>([
    {
      id: "1",
      patientId: "3",
      type: "call",
      description: "Emergency crisis call - provided grounding techniques",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      outcome: "successful",
      notes: "Patient responded well to breathing exercises. Crisis de-escalated. Scheduled follow-up.",
      followUpRequired: true,
    },
    {
      id: "2",
      patientId: "2",
      type: "message",
      description: "Medication compliance check and encouragement",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      outcome: "partial",
      notes: "Patient acknowledged message but didn't commit to medication schedule.",
      followUpRequired: true,
    },
  ])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate patient data updates
      setPatients((prev) =>
        prev.map((patient) => ({
          ...patient,
          heartRate: Math.max(60, Math.min(120, patient.heartRate + (Math.random() - 0.5) * 4)),
          stressLevel: Math.max(1, Math.min(10, patient.stressLevel + (Math.random() - 0.5) * 0.5)),
          currentMood: Math.max(1, Math.min(10, patient.currentMood + (Math.random() - 0.5) * 0.2)),
        })),
      )

      // Simulate new alerts for high-risk patients
      const highRiskPatients = patients.filter((p) => p.riskLevel === "high" || p.riskLevel === "critical")
      if (Math.random() < 0.1 && highRiskPatients.length > 0) {
        const patient = highRiskPatients[Math.floor(Math.random() * highRiskPatients.length)]
        const newAlert: Alert = {
          id: Date.now().toString(),
          patientId: patient.id,
          type: "warning",
          severity: "high",
          title: "Biometric Alert",
          description: `Elevated stress detected: ${Math.round(patient.stressLevel)}/10`,
          timestamp: new Date(),
          status: "active",
          suggestedActions: ["Check on patient", "Provide coping resources", "Monitor closely"],
        }
        setAlerts((prev) => [newAlert, ...prev.slice(0, 9)])
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [patients])

  const getRiskColor = (risk: Patient["riskLevel"]) => {
    const colors = {
      low: "bg-green-500",
      medium: "bg-yellow-500",
      high: "bg-orange-500",
      critical: "bg-red-500",
    }
    return colors[risk]
  }

  const getSeverityColor = (severity: Alert["severity"]) => {
    const colors = {
      low: "text-green-600",
      medium: "text-yellow-600",
      high: "text-orange-600",
      critical: "text-red-600",
    }
    return colors[severity]
  }

  const getTrendIcon = (trend: "improving" | "stable" | "declining") => {
    if (trend === "improving") return <TrendingUp className="w-4 h-4 text-green-500" />
    if (trend === "declining") return <TrendingDown className="w-4 h-4 text-red-500" />
    return <Activity className="w-4 h-4 text-gray-500" />
  }

  const executeIntervention = (patientId: string, type: Intervention["type"], description: string) => {
    const newIntervention: Intervention = {
      id: Date.now().toString(),
      patientId,
      type,
      description,
      timestamp: new Date(),
      outcome: "pending",
      notes: "",
      followUpRequired: true,
    }

    setInterventions((prev) => [newIntervention, ...prev])

    // Update patient last intervention time
    setPatients((prev) => prev.map((p) => (p.id === patientId ? { ...p, lastIntervention: new Date() } : p)))

    // Simulate intervention outcome after delay
    setTimeout(() => {
      setInterventions((prev) =>
        prev.map((i) =>
          i.id === newIntervention.id
            ? {
                ...i,
                outcome: Math.random() > 0.3 ? "successful" : "partial",
                notes: "Intervention completed. Patient responded positively.",
              }
            : i,
        ),
      )
    }, 3000)
  }

  const acknowledgeAlert = (alertId: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, status: "acknowledged" } : alert)))
  }

  const filteredAlerts = alerts.filter((alert) => {
    if (alertFilter === "all") return true
    if (alertFilter === "active") return alert.status === "active"
    return alert.severity === alertFilter
  })

  const criticalAlerts = alerts.filter((alert) => alert.severity === "critical" && alert.status === "active")
  const highRiskPatients = patients.filter((p) => p.riskLevel === "high" || p.riskLevel === "critical")

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-orange-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-serif font-bold text-gray-800 mb-2">Advanced Caregiver Dashboard</h1>
            <p className="text-lg text-gray-600">Real-time patient monitoring and crisis intervention</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="bg-white/50">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button variant="outline" className="bg-white/50">
              <FileText className="w-4 h-4 mr-2" />
              Reports
            </Button>
            {criticalAlerts.length > 0 && (
              <Button className="bg-red-500 hover:bg-red-600 text-white animate-pulse">
                <AlertTriangle className="w-4 h-4 mr-2" />
                {criticalAlerts.length} Critical Alert{criticalAlerts.length > 1 ? "s" : ""}
              </Button>
            )}
          </div>
        </div>

        {/* Critical Alerts Banner */}
        {criticalAlerts.length > 0 && (
          <Card className="mb-6 border-red-500 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-red-500 animate-pulse" />
                <div className="flex-1">
                  <h3 className="font-semibold text-red-800">CRITICAL ALERTS REQUIRE IMMEDIATE ATTENTION</h3>
                  <p className="text-red-700">
                    {criticalAlerts.length} patient{criticalAlerts.length > 1 ? "s" : ""} in crisis state
                  </p>
                </div>
                <Button className="bg-red-500 hover:bg-red-600 text-white">
                  <Phone className="w-4 h-4 mr-2" />
                  Emergency Response
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Left Column - Patient List */}
          <div className="space-y-6">
            {/* Overview Stats */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{patients.length}</p>
                    <p className="text-sm text-gray-600">Total Patients</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">{highRiskPatients.length}</p>
                    <p className="text-sm text-gray-600">High Risk</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">
                      {alerts.filter((a) => a.status === "active").length}
                    </p>
                    <p className="text-sm text-gray-600">Active Alerts</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">
                      {interventions.filter((i) => i.outcome === "successful").length}
                    </p>
                    <p className="text-sm text-gray-600">Successful</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Patient List */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  Patient Monitor
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {patients.map((patient) => (
                    <div
                      key={patient.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-all ${
                        selectedPatient === patient.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                      onClick={() => setSelectedPatient(patient.id)}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-3 h-3 rounded-full ${getRiskColor(patient.riskLevel)}`} />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{patient.name}</p>
                          <p className="text-xs text-gray-600">{patient.condition}</p>
                        </div>
                        <Badge className={`text-xs ${getRiskColor(patient.riskLevel)} text-white`}>
                          {patient.riskLevel}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center">
                          <p className="font-semibold">{patient.currentMood}</p>
                          <p className="text-gray-500">Mood</p>
                        </div>
                        <div className="text-center">
                          <p className="font-semibold">{patient.heartRate}</p>
                          <p className="text-gray-500">HR</p>
                        </div>
                        <div className="text-center">
                          <p className="font-semibold">{patient.stressLevel.toFixed(1)}</p>
                          <p className="text-gray-500">Stress</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        <div className="flex gap-1">
                          {getTrendIcon(patient.trends.mood)}
                          {getTrendIcon(patient.trends.anxiety)}
                          {getTrendIcon(patient.trends.engagement)}
                        </div>
                        <p className="text-xs text-gray-500">
                          {Math.round((Date.now() - patient.lastSeen.getTime()) / (1000 * 60))}m ago
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle Column - Patient Details & Alerts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Selected Patient Details */}
            {selectedPatient && (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5 text-purple-500" />
                    {patients.find((p) => p.id === selectedPatient)?.name} - Detailed View
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const patient = patients.find((p) => p.id === selectedPatient)
                    if (!patient) return null

                    return (
                      <div className="space-y-6">
                        {/* Vital Signs */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center p-3 bg-red-50 rounded-lg">
                            <Heart className="w-6 h-6 text-red-500 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-red-600">{patient.heartRate}</p>
                            <p className="text-sm text-gray-600">Heart Rate</p>
                          </div>
                          <div className="text-center p-3 bg-orange-50 rounded-lg">
                            <Zap className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-orange-600">{patient.stressLevel.toFixed(1)}</p>
                            <p className="text-sm text-gray-600">Stress Level</p>
                          </div>
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <Brain className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-blue-600">{patient.currentMood}</p>
                            <p className="text-sm text-gray-600">Mood</p>
                          </div>
                          <div className="text-center p-3 bg-purple-50 rounded-lg">
                            <Clock className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-purple-600">{patient.sleepHours}</p>
                            <p className="text-sm text-gray-600">Sleep Hours</p>
                          </div>
                        </div>

                        {/* Trends */}
                        <div>
                          <h4 className="font-medium mb-3">Trend Analysis</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="flex items-center gap-2">
                              <span className="text-sm">Mood:</span>
                              {getTrendIcon(patient.trends.mood)}
                              <span className="text-sm capitalize">{patient.trends.mood}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm">Anxiety:</span>
                              {getTrendIcon(patient.trends.anxiety)}
                              <span className="text-sm capitalize">{patient.trends.anxiety}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm">Engagement:</span>
                              {getTrendIcon(patient.trends.engagement)}
                              <span className="text-sm capitalize">{patient.trends.engagement}</span>
                            </div>
                          </div>
                        </div>

                        {/* Medication Compliance */}
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">Medication Compliance</span>
                            <span className="text-sm text-gray-600">{patient.medicationCompliance}%</span>
                          </div>
                          <Progress value={patient.medicationCompliance} className="h-3" />
                        </div>

                        {/* Quick Actions */}
                        <div className="flex flex-wrap gap-2">
                          <Button
                            size="sm"
                            onClick={() => executeIntervention(patient.id, "call", "Emergency wellness check")}
                            className="bg-green-500 hover:bg-green-600 text-white"
                          >
                            <Phone className="w-4 h-4 mr-2" />
                            Call Patient
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => executeIntervention(patient.id, "message", "Supportive message sent")}
                            className="bg-blue-500 hover:bg-blue-600 text-white"
                          >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Send Message
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => executeIntervention(patient.id, "therapy", "Therapy session scheduled")}
                            className="bg-purple-500 hover:bg-purple-600 text-white"
                          >
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule Session
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => executeIntervention(patient.id, "emergency", "Emergency services contacted")}
                            className="bg-red-500 hover:bg-red-600 text-white"
                          >
                            <Shield className="w-4 h-4 mr-2" />
                            Emergency
                          </Button>
                        </div>

                        {/* Care Team */}
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Assigned Caregiver:</span>
                            <p className="font-medium">{patient.assignedCaregiver}</p>
                          </div>
                          <div>
                            <span className="text-gray-600">Emergency Contact:</span>
                            <p className="font-medium">{patient.emergencyContact}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })()}
                </CardContent>
              </Card>
            )}

            {/* Alerts */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-orange-500" />
                  Active Alerts
                  <Badge className="ml-auto bg-orange-100 text-orange-700">
                    {alerts.filter((a) => a.status === "active").length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2 mb-4">
                  {["all", "critical", "high", "active"].map((filter) => (
                    <Button
                      key={filter}
                      size="sm"
                      variant={alertFilter === filter ? "default" : "outline"}
                      onClick={() => setAlertFilter(filter as any)}
                      className="capitalize"
                    >
                      {filter}
                    </Button>
                  ))}
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredAlerts.map((alert) => {
                    const patient = patients.find((p) => p.id === alert.patientId)
                    return (
                      <div
                        key={alert.id}
                        className={`p-4 border rounded-lg ${
                          alert.severity === "critical"
                            ? "border-red-500 bg-red-50"
                            : alert.severity === "high"
                              ? "border-orange-500 bg-orange-50"
                              : "border-gray-200"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle
                            className={`w-4 h-4 ${
                              alert.severity === "critical"
                                ? "text-red-500"
                                : alert.severity === "high"
                                  ? "text-orange-500"
                                  : "text-yellow-500"
                            }`}
                          />
                          <h4 className="font-medium text-sm">{alert.title}</h4>
                          <Badge className={`ml-auto text-xs ${getSeverityColor(alert.severity)}`}>
                            {alert.severity}
                          </Badge>
                        </div>

                        <p className="text-sm text-gray-700 mb-2">{alert.description}</p>
                        <p className="text-xs text-gray-500 mb-3">
                          {patient?.name} • {alert.timestamp.toLocaleTimeString()}
                        </p>

                        <div className="space-y-2">
                          <p className="text-xs font-medium text-gray-600">Suggested Actions:</p>
                          <div className="flex flex-wrap gap-1">
                            {alert.suggestedActions.map((action, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {action}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {alert.status === "active" && (
                          <div className="flex gap-2 mt-3">
                            <Button
                              size="sm"
                              onClick={() => acknowledgeAlert(alert.id)}
                              className="bg-blue-500 hover:bg-blue-600 text-white"
                            >
                              Acknowledge
                            </Button>
                            {alert.severity === "critical" && (
                              <Button
                                size="sm"
                                onClick={() =>
                                  executeIntervention(alert.patientId, "emergency", "Crisis intervention initiated")
                                }
                                className="bg-red-500 hover:bg-red-600 text-white"
                              >
                                Emergency Response
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Interventions & Analytics */}
          <div className="space-y-6">
            {/* Recent Interventions */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-green-500" />
                  Recent Interventions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {interventions.slice(0, 5).map((intervention) => {
                    const patient = patients.find((p) => p.id === intervention.patientId)
                    return (
                      <div key={intervention.id} className="p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          {intervention.type === "call" && <Phone className="w-4 h-4 text-green-500" />}
                          {intervention.type === "message" && <MessageCircle className="w-4 h-4 text-blue-500" />}
                          {intervention.type === "emergency" && <Shield className="w-4 h-4 text-red-500" />}
                          {intervention.type === "therapy" && <Brain className="w-4 h-4 text-purple-500" />}
                          <p className="font-medium text-sm">{patient?.name}</p>
                          <Badge
                            className={`ml-auto text-xs ${
                              intervention.outcome === "successful"
                                ? "bg-green-100 text-green-700"
                                : intervention.outcome === "partial"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : intervention.outcome === "pending"
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-red-100 text-red-700"
                            }`}
                          >
                            {intervention.outcome}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">{intervention.description}</p>
                        {intervention.notes && <p className="text-xs text-gray-500 italic">"{intervention.notes}"</p>}
                        <p className="text-xs text-gray-400 mt-1">{intervention.timestamp.toLocaleTimeString()}</p>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Analytics */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Intervention Success Rate</span>
                      <span>
                        {Math.round(
                          (interventions.filter((i) => i.outcome === "successful").length / interventions.length) * 100,
                        )}
                        %
                      </span>
                    </div>
                    <Progress
                      value={
                        (interventions.filter((i) => i.outcome === "successful").length / interventions.length) * 100
                      }
                      className="h-2"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Average Response Time</span>
                      <span>4.2 min</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Patient Engagement</span>
                      <span>78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <p className="text-lg font-bold text-green-600">
                        {patients.filter((p) => p.trends.mood === "improving").length}
                      </p>
                      <p className="text-xs text-gray-600">Improving</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-red-600">
                        {patients.filter((p) => p.trends.mood === "declining").length}
                      </p>
                      <p className="text-xs text-gray-600">Declining</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button size="sm" className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                  <Video className="w-4 h-4 mr-2" />
                  Start Group Session
                </Button>
                <Button size="sm" className="w-full bg-green-500 hover:bg-green-600 text-white">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Send Wellness Check
                </Button>
                <Button size="sm" className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
                <Button size="sm" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Follow-ups
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
