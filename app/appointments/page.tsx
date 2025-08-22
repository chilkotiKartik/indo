"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar } from "@/components/ui/calendar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HapticFeedback } from "@/lib/haptic-feedback"
import { CalendarIcon, Clock, MapPin, Video, Phone, Plus, Bell, CheckCircle } from "lucide-react"

export default function AppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  const appointments = [
    {
      id: 1,
      type: "therapy",
      title: "Therapy Session",
      provider: "Dr. Sarah Johnson",
      avatar: "/hispanic-doctor-professional.png",
      date: "2024-01-15",
      time: "2:00 PM - 3:00 PM",
      location: "Virtual Session",
      status: "upcoming",
      notes: "Weekly cognitive behavioral therapy session",
    },
    {
      id: 2,
      type: "checkup",
      title: "Mental Health Check-up",
      provider: "Dr. Michael Chen",
      avatar: "/asian-man-caring.png",
      date: "2024-01-18",
      time: "10:30 AM - 11:15 AM",
      location: "HealthVerse Clinic, Room 205",
      status: "upcoming",
      notes: "Monthly progress review and medication adjustment",
    },
    {
      id: 3,
      type: "group",
      title: "Group Therapy",
      provider: "Dr. Lisa Rodriguez",
      avatar: "/asian-woman-smiling.png",
      date: "2024-01-12",
      time: "6:00 PM - 7:30 PM",
      location: "Virtual Group Room",
      status: "completed",
      notes: "Anxiety support group session",
    },
  ]

  const handleScheduleAppointment = () => {
    HapticFeedback.success()
    // Handle appointment scheduling
  }

  const handleJoinSession = (id: number) => {
    HapticFeedback.medium()
    // Handle joining virtual session
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-700"
      case "completed":
        return "bg-green-100 text-green-700"
      case "cancelled":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "therapy":
        return "🧠"
      case "checkup":
        return "🩺"
      case "group":
        return "👥"
      default:
        return "📅"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
            <p className="text-gray-600">Manage your healthcare appointments</p>
          </div>
          <Button onClick={handleScheduleAppointment} className="bg-teal-600 hover:bg-teal-700">
            <Plus className="w-4 h-4 mr-2" />
            Schedule Appointment
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-teal-600" />
                Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />

              <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-sm">Quick Actions</h3>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Bell className="w-4 h-4 mr-2" />
                  Set Reminder
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  View All Dates
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Appointments List */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="upcoming" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
                <TabsTrigger value="all">All</TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming" className="space-y-4">
                {appointments
                  .filter((apt) => apt.status === "upcoming")
                  .map((appointment) => (
                    <Card key={appointment.id} className="border-l-4 border-l-blue-500">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className="text-2xl">{getTypeIcon(appointment.type)}</div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="font-semibold text-lg">{appointment.title}</h3>
                                <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                              </div>

                              <div className="flex items-center gap-2 mb-2">
                                <Avatar className="w-6 h-6">
                                  <AvatarImage src={appointment.avatar || "/placeholder.svg"} />
                                  <AvatarFallback>
                                    {appointment.provider
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-sm font-medium">{appointment.provider}</span>
                              </div>

                              <div className="space-y-1 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                  <CalendarIcon className="w-4 h-4" />
                                  <span>{appointment.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4" />
                                  <span>{appointment.time}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4" />
                                  <span>{appointment.location}</span>
                                </div>
                              </div>

                              {appointment.notes && (
                                <p className="text-sm text-gray-500 mt-2 italic">{appointment.notes}</p>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col gap-2">
                            {appointment.location.includes("Virtual") ? (
                              <Button
                                size="sm"
                                onClick={() => handleJoinSession(appointment.id)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <Video className="w-4 h-4 mr-2" />
                                Join Session
                              </Button>
                            ) : (
                              <Button size="sm" variant="outline">
                                <MapPin className="w-4 h-4 mr-2" />
                                Get Directions
                              </Button>
                            )}
                            <Button size="sm" variant="outline">
                              <Phone className="w-4 h-4 mr-2" />
                              Call Office
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>

              <TabsContent value="completed" className="space-y-4">
                {appointments
                  .filter((apt) => apt.status === "completed")
                  .map((appointment) => (
                    <Card key={appointment.id} className="border-l-4 border-l-green-500 opacity-75">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="text-2xl">{getTypeIcon(appointment.type)}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{appointment.title}</h3>
                              <Badge className={getStatusColor(appointment.status)}>
                                <CheckCircle className="w-3 h-3 mr-1" />
                                {appointment.status}
                              </Badge>
                            </div>

                            <div className="flex items-center gap-2 mb-2">
                              <Avatar className="w-6 h-6">
                                <AvatarImage src={appointment.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {appointment.provider
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm font-medium">{appointment.provider}</span>
                            </div>

                            <div className="text-sm text-gray-600">
                              <span>
                                {appointment.date} • {appointment.time}
                              </span>
                            </div>
                          </div>

                          <Button size="sm" variant="outline">
                            View Summary
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>

              <TabsContent value="all" className="space-y-4">
                {appointments.map((appointment) => (
                  <Card
                    key={appointment.id}
                    className={`border-l-4 ${
                      appointment.status === "upcoming"
                        ? "border-l-blue-500"
                        : appointment.status === "completed"
                          ? "border-l-green-500"
                          : "border-l-gray-500"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="text-2xl">{getTypeIcon(appointment.type)}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{appointment.title}</h3>
                              <Badge className={getStatusColor(appointment.status)}>
                                {appointment.status === "completed" && <CheckCircle className="w-3 h-3 mr-1" />}
                                {appointment.status}
                              </Badge>
                            </div>

                            <div className="flex items-center gap-2 mb-1">
                              <Avatar className="w-6 h-6">
                                <AvatarImage src={appointment.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {appointment.provider
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm font-medium">{appointment.provider}</span>
                            </div>

                            <div className="text-sm text-gray-600">
                              <span>
                                {appointment.date} • {appointment.time}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {appointment.status === "upcoming" && appointment.location.includes("Virtual") && (
                            <Button
                              size="sm"
                              onClick={() => handleJoinSession(appointment.id)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Video className="w-4 h-4 mr-2" />
                              Join
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
