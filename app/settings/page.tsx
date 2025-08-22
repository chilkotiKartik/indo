"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { HapticFeedback } from "@/lib/haptic-feedback"
import { Bell, Shield, Heart, Smartphone, Volume2, Vibrate, User, Lock, Database } from "lucide-react"

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true)
  const [hapticFeedback, setHapticFeedback] = useState(true)
  const [voiceAlerts, setVoiceAlerts] = useState(false)
  const [emergencyMode, setEmergencyMode] = useState(true)
  const [musicVolume, setMusicVolume] = useState([75])
  const [alertVolume, setAlertVolume] = useState([85])

  const handleHapticTest = (type: string) => {
    switch (type) {
      case "light":
        HapticFeedback.light()
        break
      case "medium":
        HapticFeedback.medium()
        break
      case "heavy":
        HapticFeedback.heavy()
        break
      case "success":
        HapticFeedback.success()
        break
      case "error":
        HapticFeedback.error()
        break
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Settings & Preferences</h1>
          <p className="text-gray-600">Customize your HealthVerse AI experience</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Alerts
            </TabsTrigger>
            <TabsTrigger value="privacy" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Privacy
            </TabsTrigger>
            <TabsTrigger value="accessibility" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Accessibility
            </TabsTrigger>
            <TabsTrigger value="devices" className="flex items-center gap-2">
              <Smartphone className="w-4 h-4" />
              Devices
            </TabsTrigger>
          </TabsList>

          {/* Profile Settings */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-teal-600" />
                  Profile Information
                </CardTitle>
                <CardDescription>Update your personal information and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src="/asian-woman-smiling.png" />
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" onClick={() => HapticFeedback.light()}>
                      Change Photo
                    </Button>
                    <p className="text-sm text-gray-500">JPG, PNG up to 5MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="Sarah" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Chen" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="sarah.chen@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" defaultValue="+1 (555) 123-4567" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Health Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="age">Age</Label>
                      <Input id="age" defaultValue="28" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="condition">Primary Condition</Label>
                      <Input id="condition" defaultValue="Anxiety & Depression" />
                    </div>
                  </div>
                </div>

                <Button onClick={() => HapticFeedback.success()} className="bg-teal-600 hover:bg-teal-700">
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-teal-600" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Control how and when you receive alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Push Notifications</Label>
                      <p className="text-sm text-gray-500">Receive notifications on your device</p>
                    </div>
                    <Switch
                      checked={notifications}
                      onCheckedChange={(checked) => {
                        setNotifications(checked)
                        HapticFeedback.light()
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Haptic Feedback</Label>
                      <p className="text-sm text-gray-500">Feel vibrations for interactions</p>
                    </div>
                    <Switch
                      checked={hapticFeedback}
                      onCheckedChange={(checked) => {
                        setHapticFeedback(checked)
                        if (checked) HapticFeedback.success()
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Voice Alerts</Label>
                      <p className="text-sm text-gray-500">Spoken notifications for important alerts</p>
                    </div>
                    <Switch
                      checked={voiceAlerts}
                      onCheckedChange={(checked) => {
                        setVoiceAlerts(checked)
                        HapticFeedback.light()
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Emergency Mode</Label>
                      <p className="text-sm text-gray-500">Enhanced alerts for crisis situations</p>
                    </div>
                    <Switch
                      checked={emergencyMode}
                      onCheckedChange={(checked) => {
                        setEmergencyMode(checked)
                        HapticFeedback.medium()
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Volume Controls</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="flex items-center gap-2">
                          <Volume2 className="w-4 h-4" />
                          Music Volume
                        </Label>
                        <span className="text-sm text-gray-500">{musicVolume[0]}%</span>
                      </div>
                      <Slider
                        value={musicVolume}
                        onValueChange={setMusicVolume}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="flex items-center gap-2">
                          <Bell className="w-4 h-4" />
                          Alert Volume
                        </Label>
                        <span className="text-sm text-gray-500">{alertVolume[0]}%</span>
                      </div>
                      <Slider
                        value={alertVolume}
                        onValueChange={setAlertVolume}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Test Haptic Feedback</h3>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleHapticTest("light")}>
                      Light
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleHapticTest("medium")}>
                      Medium
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleHapticTest("heavy")}>
                      Heavy
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleHapticTest("success")}>
                      Success
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleHapticTest("error")}>
                      Error
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy Settings */}
          <TabsContent value="privacy" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-teal-600" />
                  Privacy & Security
                </CardTitle>
                <CardDescription>Control your data and privacy settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Data Sharing with Family</Label>
                      <p className="text-sm text-gray-500">Allow family members to see your health data</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Anonymous Analytics</Label>
                      <p className="text-sm text-gray-500">Help improve HealthVerse AI with anonymous data</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Location Services</Label>
                      <p className="text-sm text-gray-500">Use location for emergency services</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Data Management</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Database className="w-4 h-4 mr-2" />
                      Export My Data
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Lock className="w-4 h-4 mr-2" />
                      Change Password
                    </Button>
                    <Button variant="destructive" className="w-full justify-start">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Accessibility Settings */}
          <TabsContent value="accessibility" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-teal-600" />
                  Accessibility Options
                </CardTitle>
                <CardDescription>Customize the app for your needs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>High Contrast Mode</Label>
                      <p className="text-sm text-gray-500">Increase contrast for better visibility</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Large Text</Label>
                      <p className="text-sm text-gray-500">Increase font size throughout the app</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Reduce Motion</Label>
                      <p className="text-sm text-gray-500">Minimize animations and transitions</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Screen Reader Support</Label>
                      <p className="text-sm text-gray-500">Enhanced compatibility with screen readers</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Device Settings */}
          <TabsContent value="devices" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-teal-600" />
                  Connected Devices
                </CardTitle>
                <CardDescription>Manage your connected health devices</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Heart className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Apple Watch Series 9</p>
                        <p className="text-sm text-gray-500">Connected • Last sync: 2 min ago</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      Active
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Smartphone className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium">iPhone 15 Pro</p>
                        <p className="text-sm text-gray-500">Connected • Health app synced</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      Active
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg opacity-60">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Vibrate className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium">Fitbit Charge 6</p>
                        <p className="text-sm text-gray-500">Disconnected • Last seen: 2 days ago</p>
                      </div>
                    </div>
                    <Badge variant="outline">Offline</Badge>
                  </div>
                </div>

                <Button className="w-full bg-teal-600 hover:bg-teal-700">Add New Device</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
