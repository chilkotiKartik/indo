"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Phone, PhoneCall, PhoneOff, Clock, User, Settings, Activity, Users, Calendar } from "lucide-react"

interface CallLog {
  id: string
  patientName: string
  timestamp: Date
  duration: number
  outcome: "successful" | "no-answer" | "voicemail" | "escalated"
  trigger: "offline-alert" | "crisis-detected" | "scheduled" | "manual"
  aiProtocol: string
  notes: string
  followUpRequired: boolean
}

interface Patient {
  id: string
  name: string
  phone: string
  lastSeen: Date
  status: "online" | "offline" | "crisis" | "stable"
  riskLevel: "low" | "medium" | "high"
  preferredProtocols: string[]
}

export default function AICallingPage() {
  const [activeCall, setActiveCall] = useState<CallLog | null>(null)
  const [isCallInProgress, setIsCallInProgress] = useState(false)
  const [callState, setCallState] = useState<"idle" | "dialing" | "ringing" | "connected" | "ended">("idle")
  const [connectionQuality, setConnectionQuality] = useState<"excellent" | "good" | "poor">("excellent")
  const [callTimer, setCallTimer] = useState(0)
  const [callLogs, setCallLogs] = useState<CallLog[]>([
    {
      id: "1",
      patientName: "Sarah Chen",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      duration: 180,
      outcome: "successful",
      trigger: "crisis-detected",
      aiProtocol: "Anxiety Support Protocol",
      notes: "Patient responded well to breathing exercises. Anxiety reduced from 8/10 to 4/10.",
      followUpRequired: false,
    },
    {
      id: "2",
      patientName: "Michael Rodriguez",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      duration: 0,
      outcome: "no-answer",
      trigger: "offline-alert",
      aiProtocol: "Wellness Check Protocol",
      notes: "No response. Escalated to family member contact.",
      followUpRequired: true,
    },
    {
      id: "3",
      patientName: "Emily Watson",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      duration: 240,
      outcome: "successful",
      trigger: "scheduled",
      aiProtocol: "Daily Check-in Protocol",
      notes: "Routine check-in completed. Patient reported good mood and sleep quality.",
      followUpRequired: false,
    },
  ])

  const [patients, setPatients] = useState<Patient[]>([
    {
      id: "1",
      name: "Sarah Chen",
      phone: "+1 (555) 123-4567",
      lastSeen: new Date(Date.now() - 30 * 60 * 1000),
      status: "stable",
      riskLevel: "low",
      preferredProtocols: ["Breathing Exercises", "Mindfulness", "Music Therapy"],
    },
    {
      id: "2",
      name: "Michael Rodriguez",
      phone: "+1 (555) 234-5678",
      lastSeen: new Date(Date.now() - 3 * 60 * 60 * 1000),
      status: "offline",
      riskLevel: "medium",
      preferredProtocols: ["Crisis Support", "Family Contact", "Emergency Services"],
    },
    {
      id: "3",
      name: "Emily Watson",
      phone: "+1 (555) 345-6789",
      lastSeen: new Date(Date.now() - 15 * 60 * 1000),
      status: "online",
      riskLevel: "low",
      preferredProtocols: ["Daily Check-in", "Wellness Tips", "Medication Reminders"],
    },
    {
      id: "4",
      name: "David Kim",
      phone: "+1 (555) 456-7890",
      lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: "crisis",
      riskLevel: "high",
      preferredProtocols: ["Crisis Intervention", "Emergency Contact", "Immediate Support"],
    },
  ])

  const [callQueue, setCallQueue] = useState<string[]>([])
  const [aiProtocols] = useState([
    {
      name: "Crisis Intervention Protocol",
      description: "Immediate support for patients in crisis",
      steps: ["Assess immediate safety", "Provide grounding techniques", "Connect to human counselor"],
      duration: "5-10 minutes",
    },
    {
      name: "Anxiety Support Protocol",
      description: "Calming techniques for anxious patients",
      steps: ["Guided breathing exercise", "Progressive muscle relaxation", "Positive affirmations"],
      duration: "3-7 minutes",
    },
    {
      name: "Wellness Check Protocol",
      description: "Regular check-in for offline patients",
      steps: ["Verify patient safety", "Assess current mood", "Provide encouragement"],
      duration: "2-5 minutes",
    },
    {
      name: "Daily Check-in Protocol",
      description: "Routine wellness monitoring",
      steps: ["Review daily goals", "Assess mood and energy", "Provide daily tips"],
      duration: "3-5 minutes",
    },
  ])

  // Simulate automatic call triggers
  useEffect(() => {
    const interval = setInterval(() => {
      // Check for patients who need calls
      patients.forEach((patient) => {
        const timeSinceLastSeen = Date.now() - patient.lastSeen.getTime()
        const hoursOffline = timeSinceLastSeen / (1000 * 60 * 60)

        // Trigger calls based on status and time offline
        if (patient.status === "crisis" && !callQueue.includes(patient.id)) {
          setCallQueue((prev) => [...prev, patient.id])
        } else if (patient.status === "offline" && hoursOffline > 2 && !callQueue.includes(patient.id)) {
          setCallQueue((prev) => [...prev, patient.id])
        }
      })
    }, 10000) // Check every 10 seconds

    return () => clearInterval(interval)
  }, [patients, callQueue])

  const initiateCall = (patientId: string, trigger: CallLog["trigger"] = "manual") => {
    const patient = patients.find((p) => p.id === patientId)
    if (!patient) return

    const protocol = getProtocolForPatient(patient)
    const newCall: CallLog = {
      id: `call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      patientName: patient.name,
      timestamp: new Date(),
      duration: 0,
      outcome: "successful",
      trigger,
      aiProtocol: protocol.name,
      notes: "",
      followUpRequired: false,
    }

    setActiveCall(newCall)
    setIsCallInProgress(true)
    setCallState("dialing")
    setCallTimer(0)

    // Remove from queue if it was queued
    setCallQueue((prev) => prev.filter((id) => id !== patientId))

    simulateRealisticCall(newCall, patient, protocol)
  }

  const simulateRealisticCall = (call: CallLog, patient: Patient, protocol: any) => {
    setTimeout(() => {
      setCallState("ringing")
      setConnectionQuality(Math.random() > 0.8 ? "poor" : Math.random() > 0.5 ? "good" : "excellent")
    }, 1500)

    setTimeout(() => {
      const willAnswer = patient.status === "crisis" ? 0.9 : Math.random() > 0.3
      if (willAnswer) {
        setCallState("connected")
        const timerInterval = setInterval(() => {
          setCallTimer((prev) => prev + 1)
        }, 1000)

        setTimeout(
          () => {
            clearInterval(timerInterval)
            setCallState("ended")
            completeCall(call, patient, protocol, "successful")
          },
          3000 + Math.random() * 4000,
        )
      } else {
        setCallState("ended")
        completeCall(call, patient, protocol, "no-answer")
      }
    }, 3000)
  }

  const completeCall = (call: CallLog, patient: Patient, protocol: any, outcome: CallLog["outcome"]) => {
    const duration = outcome === "successful" ? callTimer : 0
    const updatedCall = {
      ...call,
      duration,
      outcome,
      notes: generateEnhancedCallNotes(outcome, patient, protocol, duration),
      followUpRequired: outcome === "no-answer" || outcome === "escalated",
    }

    setActiveCall(updatedCall)
    setCallLogs((prev) => [updatedCall, ...prev])
    setIsCallInProgress(false)
    setCallState("idle")
    setCallTimer(0)

    if (outcome === "successful" && patient.status === "crisis") {
      setPatients((prev) =>
        prev.map((p) => (p.id === patient.id ? { ...p, status: "stable", lastSeen: new Date() } : p)),
      )
    }
  }

  const generateEnhancedCallNotes = (
    outcome: CallLog["outcome"],
    patient: Patient,
    protocol: any,
    duration: number,
  ) => {
    const successNotes = [
      `Patient engaged well with ${protocol.name}. Completed breathing exercises, reported 40% stress reduction. Heart rate normalized from 95 to 78 BPM.`,
      `Successful intervention using ${protocol.name}. Patient practiced grounding techniques, mood improved from 3/10 to 7/10. Scheduled follow-up in 24 hours.`,
      `Effective ${duration}s session. Patient responded positively to guided meditation, anxiety levels decreased significantly. No immediate concerns.`,
    ]

    const noAnswerNotes = [
      `No response after 3 attempts. Phone rang to voicemail. Sent SMS with crisis hotline number. Family member notified automatically.`,
      `Unable to establish contact. Left detailed voicemail with breathing exercise instructions and callback number. Escalating to emergency contact protocol.`,
      `Call went unanswered. Triggered automatic wellness check protocol. GPS location shows patient at home address. Retry scheduled in 30 minutes.`,
    ]

    return outcome === "successful"
      ? successNotes[Math.floor(Math.random() * successNotes.length)]
      : noAnswerNotes[Math.floor(Math.random() * noAnswerNotes.length)]
  }

  const getProtocolForPatient = (patient: Patient) => {
    if (patient.status === "crisis") return aiProtocols[0] // Crisis Intervention
    if (patient.status === "offline") return aiProtocols[2] // Wellness Check
    return aiProtocols[3] // Daily Check-in
  }

  const getStatusColor = (status: Patient["status"]) => {
    const colors = {
      online: "bg-green-500",
      offline: "bg-yellow-500",
      crisis: "bg-red-500",
      stable: "bg-blue-500",
    }
    return colors[status]
  }

  const getRiskColor = (risk: Patient["riskLevel"]) => {
    const colors = {
      low: "text-green-600",
      medium: "text-yellow-600",
      high: "text-red-600",
    }
    return colors[risk]
  }

  const getOutcomeColor = (outcome: CallLog["outcome"]) => {
    const colors = {
      successful: "text-green-600",
      "no-answer": "text-yellow-600",
      voicemail: "text-blue-600",
      escalated: "text-red-600",
    }
    return colors[outcome]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-gray-800 mb-2">AI Calling & Outreach System</h1>
          <p className="text-lg text-gray-600">Automated patient support and crisis intervention</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Active Call & Queue */}
          <div className="space-y-6">
            {/* Active Call */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PhoneCall className="w-5 h-5 text-green-500" />
                  Active Call
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isCallInProgress ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          callState === "dialing"
                            ? "bg-blue-500 animate-pulse"
                            : callState === "ringing"
                              ? "bg-yellow-500 animate-bounce"
                              : callState === "connected"
                                ? "bg-green-500 animate-pulse"
                                : "bg-gray-500"
                        }`}
                      >
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">{activeCall?.patientName}</p>
                        <p className="text-sm text-gray-600 capitalize">
                          {callState === "dialing" && "Connecting..."}
                          {callState === "ringing" && "Ringing..."}
                          {callState === "connected" &&
                            `Connected • ${Math.floor(callTimer / 60)}:${(callTimer % 60).toString().padStart(2, "0")}`}
                          {callState === "ended" && "Call ended"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          connectionQuality === "excellent"
                            ? "bg-green-500"
                            : connectionQuality === "good"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                      ></div>
                      <span className="text-xs text-gray-600 capitalize">{connectionQuality} connection</span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Protocol:</span>
                        <span className="font-medium">{activeCall?.aiProtocol}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Trigger:</span>
                        <Badge variant="outline" className="capitalize">
                          {activeCall?.trigger.replace("-", " ")}
                        </Badge>
                      </div>
                      {callState === "connected" && (
                        <div className="bg-blue-50 rounded p-2">
                          <p className="text-xs text-blue-700">
                            🤖 AI Analysis: Patient voice indicates {Math.random() > 0.5 ? "improving" : "stable"}{" "}
                            emotional state
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-red-500 hover:bg-red-600 text-white flex-1"
                        onClick={() => {
                          setCallState("ended")
                          completeCall(
                            activeCall!,
                            patients.find((p) => p.name === activeCall!.patientName)!,
                            aiProtocols.find((p) => p.name === activeCall!.aiProtocol)!,
                            "successful",
                          )
                        }}
                      >
                        <PhoneOff className="w-4 h-4 mr-2" />
                        End Call
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Users className="w-4 h-4 mr-2" />
                        Escalate
                      </Button>
                    </div>
                  </div>
                ) : activeCall ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-500 rounded-full flex items-center justify-center">
                        <PhoneOff className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">{activeCall.patientName}</p>
                        <p className="text-sm text-gray-600">Call completed</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Duration:</span>
                        <span className="font-medium">
                          {Math.floor(activeCall.duration / 60)}m {activeCall.duration % 60}s
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Outcome:</span>
                        <Badge className={getOutcomeColor(activeCall.outcome)}>
                          {activeCall.outcome.replace("-", " ")}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 italic">"{activeCall.notes}"</p>

                    <Button
                      size="sm"
                      className="w-full bg-teal-500 hover:bg-teal-600 text-white"
                      onClick={() => setActiveCall(null)}
                    >
                      Clear Call
                    </Button>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <Phone className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No active calls</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Call Queue */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-orange-500" />
                  Call Queue ({callQueue.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {callQueue.length === 0 ? (
                  <p className="text-gray-500 text-sm">No pending calls</p>
                ) : (
                  <div className="space-y-3">
                    {callQueue.map((patientId) => {
                      const patient = patients.find((p) => p.id === patientId)
                      if (!patient) return null

                      return (
                        <div key={patientId} className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(patient.status)}`} />
                          <div className="flex-1">
                            <p className="font-medium text-sm">{patient.name}</p>
                            <p className="text-xs text-gray-600">
                              {patient.status === "crisis" ? "Crisis detected" : "Offline > 2 hours"}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            onClick={() =>
                              initiateCall(patientId, patient.status === "crisis" ? "crisis-detected" : "offline-alert")
                            }
                            className="bg-orange-500 hover:bg-orange-600 text-white"
                          >
                            Call
                          </Button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI Protocols */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-500" />
                  AI Protocols
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {aiProtocols.map((protocol, index) => (
                    <div key={index} className="p-3 border border-gray-200 rounded-lg">
                      <h4 className="font-medium text-sm mb-1">{protocol.name}</h4>
                      <p className="text-xs text-gray-600 mb-2">{protocol.description}</p>
                      <div className="flex justify-between items-center">
                        <Badge variant="outline" className="text-xs">
                          {protocol.duration}
                        </Badge>
                        <Button size="sm" variant="ghost" className="text-xs">
                          View Steps
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle Column - Patient List */}
          <div className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  Patient Monitor
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {patients.map((patient) => (
                    <div key={patient.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-4 h-4 rounded-full ${getStatusColor(patient.status)}`} />
                        <div className="flex-1">
                          <p className="font-medium">{patient.name}</p>
                          <p className="text-sm text-gray-600">{patient.phone}</p>
                        </div>
                        <Badge className={getRiskColor(patient.riskLevel)}>{patient.riskLevel} risk</Badge>
                      </div>

                      <div className="space-y-2 mb-3">
                        <div className="flex justify-between text-sm">
                          <span>Status:</span>
                          <span className="capitalize font-medium">{patient.status}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Last seen:</span>
                          <span>{patient.lastSeen.toLocaleTimeString()}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => initiateCall(patient.id)}
                          disabled={isCallInProgress}
                          className="bg-green-500 hover:bg-green-600 text-white flex-1"
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          <User className="w-4 h-4 mr-2" />
                          Profile
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Call Logs & Analytics */}
          <div className="space-y-6">
            {/* Call Statistics */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-teal-500" />
                  Call Statistics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-teal-600">{callLogs.length}</p>
                    <p className="text-sm text-gray-600">Total Calls</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">
                      {callLogs.filter((log) => log.outcome === "successful").length}
                    </p>
                    <p className="text-sm text-gray-600">Successful</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">{callQueue.length}</p>
                    <p className="text-sm text-gray-600">In Queue</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">
                      {patients.filter((p) => p.status === "crisis").length}
                    </p>
                    <p className="text-sm text-gray-600">Crisis</p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-sm text-gray-600 mb-2">Success Rate</p>
                  <Progress
                    value={(callLogs.filter((log) => log.outcome === "successful").length / callLogs.length) * 100}
                    className="h-3"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {Math.round(
                      (callLogs.filter((log) => log.outcome === "successful").length / callLogs.length) * 100,
                    )}
                    %
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Recent Call Logs */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  Recent Call Logs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {callLogs.map((log) => (
                    <div key={log.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className={`w-3 h-3 rounded-full ${getOutcomeColor(log.outcome).replace("text-", "bg-")}`}
                        />
                        <p className="font-medium text-sm">{log.patientName}</p>
                        <Badge variant="outline" className="text-xs ml-auto">
                          {log.trigger.replace("-", " ")}
                        </Badge>
                      </div>

                      <div className="space-y-1 mb-2">
                        <div className="flex justify-between text-xs">
                          <span>Protocol:</span>
                          <span>{log.aiProtocol}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Duration:</span>
                          <span>
                            {log.duration > 0 ? `${Math.floor(log.duration / 60)}m ${log.duration % 60}s` : "N/A"}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Time:</span>
                          <span>{log.timestamp.toLocaleTimeString()}</span>
                        </div>
                      </div>

                      <p className="text-xs text-gray-600 italic mb-2">"{log.notes}"</p>

                      {log.followUpRequired && (
                        <Badge className="text-xs bg-yellow-100 text-yellow-700">Follow-up Required</Badge>
                      )}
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
