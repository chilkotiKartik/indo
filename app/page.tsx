"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Brain,
  Users,
  Shield,
  Sparkles,
  ArrowRight,
  MessageCircle,
  Activity,
  Star,
  CheckCircle,
  Zap,
  Headphones,
  Play,
  TrendingUp,
  Clock,
} from "lucide-react"

export default function LandingPage() {
  const [isEntering, setIsEntering] = useState(false)
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`)

  const handleEnterHealthVerse = () => {
    setIsEntering(true)
    localStorage.setItem("healthverse_session", sessionId)
    setTimeout(() => {
      window.location.href = `/auth?session=${sessionId}&entry=landing`
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-primary/5 min-h-screen flex items-center">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute top-3/4 left-3/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Logo and Brand */}
            <div className="inline-flex items-center justify-center w-24 h-24 bg-primary rounded-3xl mb-8 shadow-2xl animate-breathe">
              <Heart className="w-12 h-12 text-primary-foreground" />
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-black text-foreground mb-6 leading-tight">
              HealthVerse
              <span className="block text-primary">AI</span>
            </h1>

            <p className="text-2xl md:text-3xl text-muted-foreground font-light mb-8 max-w-3xl mx-auto">
              Your Recovery, <span className="text-primary font-medium">Redefined</span>
            </p>

            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Experience personalized healthcare with AI companions, immersive VR healing, family support, and
              comprehensive wellness tracking.
            </p>

            {/* CTA Section */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button
                onClick={handleEnterHealthVerse}
                disabled={isEntering}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-xl font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 animate-glow"
              >
                {isEntering ? (
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                    Entering HealthVerse...
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Play className="w-6 h-6" />
                    Start Your Journey
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg font-medium rounded-2xl border-2 bg-transparent"
              >
                Watch Demo
                <Play className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="w-4 h-4 text-primary" />
                HIPAA Compliant
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Brain className="w-4 h-4 text-primary" />
                AI-Powered
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4 text-primary" />
                24/7 Support
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <TrendingUp className="w-4 h-4 text-primary" />
                95% Success Rate
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <Brain className="w-8 h-8 text-teal-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700">AI Companion</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <Sparkles className="w-8 h-8 text-coral-500 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700">VR Healing</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700">Family Support</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <Shield className="w-8 h-8 text-teal-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700">Secure & Private</p>
          </CardContent>
        </Card>
      </div>

      {/* Features Section */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">Core Features</Badge>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Comprehensive Health <span className="text-primary">Ecosystem</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              HealthVerse AI combines cutting-edge technology with compassionate care to create a holistic healing
              experience
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Feature cards with improved design */}
            <Card className="bg-card border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10 pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold text-card-foreground mb-3">SwasthAI Companion</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Your personal AI health companion providing 24/7 emotional support, health guidance, and personalized
                  recommendations.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">Multilingual support</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">Mood-aware responses</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">Voice interaction</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10 pb-4">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="w-8 h-8 text-secondary" />
                </div>
                <CardTitle className="text-2xl font-bold text-card-foreground mb-3">VR Healing Rooms</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Immersive virtual environments designed to reduce stress, anxiety, and promote healing through guided
                  meditation.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span className="text-muted-foreground">Forest Sanctuary</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span className="text-muted-foreground">Healing Beach</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span className="text-muted-foreground">Sacred Temple</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10 pb-4">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Activity className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-2xl font-bold text-card-foreground mb-3">Health Tracking</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Comprehensive vitals monitoring with real-time insights and personalized health recommendations.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-muted-foreground">Heart rate monitoring</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-muted-foreground">Sleep tracking</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-muted-foreground">Mood analytics</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* AI Bot Ecosystem */}
      <section className="py-20 px-4 bg-gradient-to-br from-teal-50 to-emerald-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">AI-Powered Health Assistants</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet your team of specialized AI companions, each designed to support different aspects of your health
              journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Health Agent</h3>
                <p className="text-sm text-gray-600 mb-4">Symptom checker, health insights, and medical guidance</p>
                <Badge className="bg-teal-100 text-teal-700">Available 24/7</Badge>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Fitness Coach</h3>
                <p className="text-sm text-gray-600 mb-4">Personalized workouts, progress tracking, and motivation</p>
                <Badge className="bg-coral-100 text-coral-700">Adaptive Plans</Badge>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Nutrition Guide</h3>
                <p className="text-sm text-gray-600 mb-4">Meal planning, dietary advice, and nutrition tracking</p>
                <Badge className="bg-yellow-100 text-yellow-700">Smart Recipes</Badge>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Headphones className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Therapy Companion</h3>
                <p className="text-sm text-gray-600 mb-4">Mental health support, mindfulness, and emotional wellness</p>
                <Badge className="bg-purple-100 text-purple-700">Confidential</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">Trusted by Thousands</h2>
            <p className="text-xl text-gray-600">Real stories from our HealthVerse community</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "HealthVerse AI transformed my recovery journey. The VR healing rooms helped me manage anxiety, and
                  SwasthAI was like having a caring friend available 24/7."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                    <span className="text-teal-600 font-semibold">S</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Sarah Chen</p>
                    <p className="text-sm text-gray-500">Recovery Patient</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "As a family member, the real-time updates and emergency alerts gave us peace of mind. We felt
                  connected to mom's recovery every step of the way."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-coral-100 rounded-full flex items-center justify-center">
                    <span className="text-coral-600 font-semibold">M</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Michael Rodriguez</p>
                    <p className="text-sm text-gray-500">Family Member</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "The comprehensive health tracking and AI insights help me provide better care for my patients.
                  HealthVerse is revolutionizing healthcare delivery."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-yellow-600 font-semibold">D</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Dr. Emily Watson</p>
                    <p className="text-sm text-gray-500">Healthcare Provider</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-teal-100">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1M+</div>
              <div className="text-teal-100">VR Sessions</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-teal-100">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-teal-100">AI Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-bold text-gray-800 mb-6">Ready to Transform Your Health Journey?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have discovered a new way to heal, connect, and thrive with HealthVerse AI.
          </p>
          <Button
            onClick={handleEnterHealthVerse}
            disabled={isEntering}
            className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-12 py-4 text-xl font-medium rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {isEntering ? (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Entering HealthVerse...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                Start Your Journey Today
                <ArrowRight className="w-6 h-6" />
              </div>
            )}
          </Button>
          <p className="text-sm text-gray-500 mt-6">Free to start • No credit card required • HIPAA compliant</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-800 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-6 h-6 text-teal-400" />
                <span className="text-xl font-serif font-bold">HealthVerse AI</span>
              </div>
              <p className="text-gray-400 text-sm">
                Revolutionizing healthcare through AI, VR, and compassionate technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>AI Companions</li>
                <li>VR Healing</li>
                <li>Family Connect</li>
                <li>Health Tracking</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Help Center</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>About Us</li>
                <li>Careers</li>
                <li>Press</li>
                <li>Partners</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 HealthVerse AI. All rights reserved. Made with ❤️ for better health outcomes.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
