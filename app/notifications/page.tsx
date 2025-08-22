"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HapticFeedback } from "@/lib/haptic-feedback"
import { Bell, Heart, AlertTriangle, Calendar, Zap, CheckCircle, X, Clock } from "lucide-react"

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "alert",
      title: "Mood Check Reminder",
      message: "Time for your evening mood check-in. How are you feeling?",
      time: "2 minutes ago",
      read: false,
      priority: "high",
    },
    {
      id: 2,
      type: "family",
      title: "Message from Mom",
      message: "Thinking of you today! Remember to take your vitamins 💕",
      time: "15 minutes ago",
      read: false,
      priority: "medium",
    },
    {
      id: 3,
      type: "achievement",
      title: "Achievement Unlocked!",
      message: "Congratulations! You completed 7 days of consistent mood tracking.",
      time: "1 hour ago",
      read: true,
      priority: "low",
    },
    {
      id: 4,
      type: "appointment",
      title: "Upcoming Appointment",
      message: "Dr. Sarah Johnson - Tomorrow at 2:00 PM",
      time: "3 hours ago",
      read: false,
      priority: "high",
    },
    {
      id: 5,
      type: "system",
      title: "VR Session Complete",
      message: "Great job! You completed a 20-minute Forest Sanctuary session.",
      time: "5 hours ago",
      read: true,
      priority: "low",
    },
  ])

  const markAsRead = (id: number) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
    HapticFeedback.light()
  }

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
    HapticFeedback.medium()
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
    HapticFeedback.success()
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="w-5 h-5 text-orange-500" />
      case "family":
        return <Heart className="w-5 h-5 text-pink-500" />
      case "achievement":
        return <Zap className="w-5 h-5 text-yellow-500" />
      case "appointment":
        return <Calendar className="w-5 h-5 text-blue-500" />
      case "system":
        return <Bell className="w-5 h-5 text-gray-500" />
      default:
        return <Bell className="w-5 h-5 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600">Stay updated with your health journey</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="bg-teal-100 text-teal-700">
              {unreadCount} unread
            </Badge>
            <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>
              Mark All Read
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="family">Family</TabsTrigger>
            <TabsTrigger value="appointments">Medical</TabsTrigger>
            <TabsTrigger value="achievements">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {notifications.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Bell className="w-12 h-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No notifications</h3>
                  <p className="text-gray-500 text-center">You're all caught up! Check back later for updates.</p>
                </CardContent>
              </Card>
            ) : (
              notifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`transition-all duration-200 hover:shadow-md ${
                    !notification.read ? "border-l-4 border-l-teal-500 bg-teal-50/30" : ""
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">{getIcon(notification.type)}</div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className={`font-semibold ${!notification.read ? "text-gray-900" : "text-gray-700"}`}>
                                {notification.title}
                              </h3>
                              <Badge variant="outline" className={`text-xs ${getPriorityColor(notification.priority)}`}>
                                {notification.priority}
                              </Badge>
                            </div>
                            <p className={`text-sm ${!notification.read ? "text-gray-700" : "text-gray-500"}`}>
                              {notification.message}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <Clock className="w-3 h-3 text-gray-400" />
                              <span className="text-xs text-gray-500">{notification.time}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            {!notification.read && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => markAsRead(notification.id)}
                                className="h-8 w-8 p-0"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteNotification(notification.id)}
                              className="h-8 w-8 p-0 text-gray-400 hover:text-red-500"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="alerts">
            <div className="space-y-4">
              {notifications
                .filter((n) => n.type === "alert")
                .map((notification) => (
                  <Card key={notification.id} className="border-l-4 border-l-orange-500">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5 text-orange-500" />
                        <div className="flex-1">
                          <h3 className="font-semibold">{notification.title}</h3>
                          <p className="text-sm text-gray-600">{notification.message}</p>
                        </div>
                        <span className="text-xs text-gray-500">{notification.time}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="family">
            <div className="space-y-4">
              {notifications
                .filter((n) => n.type === "family")
                .map((notification) => (
                  <Card key={notification.id} className="border-l-4 border-l-pink-500">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src="/older-asian-woman-smiling.png" />
                          <AvatarFallback>M</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-semibold">{notification.title}</h3>
                          <p className="text-sm text-gray-600">{notification.message}</p>
                        </div>
                        <span className="text-xs text-gray-500">{notification.time}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="appointments">
            <div className="space-y-4">
              {notifications
                .filter((n) => n.type === "appointment")
                .map((notification) => (
                  <Card key={notification.id} className="border-l-4 border-l-blue-500">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-blue-500" />
                        <div className="flex-1">
                          <h3 className="font-semibold">{notification.title}</h3>
                          <p className="text-sm text-gray-600">{notification.message}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements">
            <div className="space-y-4">
              {notifications
                .filter((n) => n.type === "achievement")
                .map((notification) => (
                  <Card
                    key={notification.id}
                    className="border-l-4 border-l-yellow-500 bg-gradient-to-r from-yellow-50 to-orange-50"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                          <Zap className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-yellow-800">{notification.title}</h3>
                          <p className="text-sm text-yellow-700">{notification.message}</p>
                        </div>
                        <Badge className="bg-yellow-200 text-yellow-800">+50 XP</Badge>
                      </div>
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
