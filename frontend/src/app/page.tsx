"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Brain, Users, Globe, Play, ChevronRight, Heart, Lightbulb, Shield, Star, Target, Award, Rocket, GraduationCap, FileText, Music, Theater, Palette, BookOpen, MessageCircle } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"

const values = [
  {
    icon: Heart,
    title: "Student-Centered",
    description: "Every decision we make puts student success and well-being at the center",
    gradient: "from-pink-400 to-red-400",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Embracing cutting-edge technology to create engaging learning experiences",
    gradient: "from-yellow-400 to-orange-400",
  },
  {
    icon: Shield,
    title: "Excellence",
    description: "Maintaining the highest standards in education and platform quality",
    gradient: "from-blue-400 to-purple-400",
  },
  {
    icon: Globe,
    title: "Accessibility",
    description: "Making quality education available to students worldwide",
    gradient: "from-green-400 to-teal-400",
  },
]

const achievements = [
  {
    number: "500K+",
    label: "Students Worldwide",
    icon: Users,
  },
  {
    number: "15K+",
    label: "Certified Teachers",
    icon: Award,
  },
  {
    number: "98%",
    label: "Student Satisfaction",
    icon: Star,
  },
  {
    number: "50+",
    label: "Countries Served",
    icon: Globe,
  },
]

const educationalOfferings = [
  {
    icon: GraduationCap,
    title: "ACADEMIC",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: FileText,
    title: "AI-ENABLED LEARNING",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Heart,
    title: "DRILLS EXERCISES & YOGA",
    color: "from-pink-500 to-pink-600",
  },
  {
    icon: Music,
    title: "MUSIC & DANCE",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Theater,
    title: "DRAMA",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: Palette,
    title: "ART & CRAFTS",
    color: "from-red-500 to-red-600",
  },
  {
    icon: BookOpen,
    title: "MODERN UNITED NATIONS",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    icon: Globe,
    title: "INTERNATIONAL CONFERENCES",
    color: "from-teal-500 to-teal-600",
  },
]

const features = [
  {
    icon: Trophy,
    title: "Gamified Learning",
    description: "Quests, badges, and leaderboards make learning engaging and fun",
  },
  {
    icon: Brain,
    title: "AI Personalization",
    description: "Adaptive lesson paths and smart content recommendations",
  },
  {
    icon: Users,
    title: "Teacher Dashboards",
    description: "Comprehensive analytics and lesson management tools",
  },
  {
    icon: Globe,
    title: "Dual Curriculum",
    description: "UK and US curriculum mapping for global compatibility",
  },
]
export default function HomePage() {
  return (
    <main className="flex-1">
      <Navigation/>
      <div
        className="relative min-h-[700px] bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/images/students-learning.jpg')",
        }}
      >
       
        <div className="text-center space-y-6 px-6 max-w-4xl">
       
          <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
            Welcome to DATAVALLEY ONLINE EdTech
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
            Comprehensive K12 education platform with UK, USA, and Global curricula. Learn through interactive content,
            games, and expert guidance.
          </p>
          <div className="flex items-center justify-center gap-4 pt-4">
            <Button size="lg" className="gap-2 bg-white text-black hover:bg-gray-100">
              <Star className="w-5 h-5" />
              Start Learning
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-black bg-transparent"
            >
              Explore Curricula
            </Button>
          </div>
        </div>
      </div>   {/* ✅ closing background div properly */}

      <div className="p-6 space-y-8">
        <div className="max-w-4xl mx-auto text-center space-y-6 py-12">
          <h2 className="text-3xl font-bold text-foreground">About DataValley Online EdTech Platform</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="text-lg leading-relaxed">
              K-12 online schooling makes learning fun and interactive for students from kindergarten to grade 12. With
              engaging lessons, live classes, and exciting activities, students can explore subjects at their own pace
              and discover new interests. From colorful early learning modules to advanced high school courses, the
              platform is designed to support every stage of a student's journey.
            </p>
            <p className="text-lg leading-relaxed">
              Online learning also provides the freedom to study anytime, anywhere, while still connecting with teachers
              and classmates. With the right mix of technology and creativity, K-12 online education helps students stay
              curious, motivated, and ready for the future.
            </p>
          </div>
        </div>
      </div>
      
  

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold mb-4">Why Choose Our Platform?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Modern learning tools that engage students and empower teachers with comprehensive analytics and
              curriculum management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <feature.icon className="h-12 w-12 mx-auto text-primary mb-4" />
                  <CardTitle className="font-poppins">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do and shape the future of education
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${value.gradient} rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="font-poppins text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold mb-4">What Makes Us Different</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Innovative features designed to make learning more effective, engaging, and accessible
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-green-400 rounded-lg flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="font-poppins text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Beyond Boundaries - Colorful Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <p className="text-lg font-semibold text-gray-800 max-w-4xl">
                  WE ARE COMMITTED TO MAKING A WORLD-CLASS EDUCATION AFFORDABLE & QUALITY DELIVERED WITH THE BEST ONLINE SCHOOL THAT SUPPORT AT EVERY LEVEL.
                </p>
              </div>
            </div>
            <h2 className="font-poppins text-5xl font-bold mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              EDUCATION BEYOND BOUNDARIES
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {educationalOfferings.map((offering, index) => (
              <div key={index} className="text-center group">
                <div className={`w-20 h-20 bg-gradient-to-r ${offering.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <offering.icon className="h-10 w-10 text-white" />
                </div>
                <div className="text-sm font-bold text-gray-800 group-hover:text-gray-600 transition-colors">
                  {offering.title}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              READ MORE →
            </Button>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16">
        <div className="container mx-auto text-center">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold mb-4">Our Impact</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Numbers that reflect our commitment to educational excellence and global reach
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="h-8 w-8 text-white" />
                </div>
                <div className="font-poppins text-3xl font-bold text-primary mb-2">{achievement.number}</div>
                <div className="text-sm text-muted-foreground font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto flex flex-col items-center text-center ">
          <h2 className="font-poppins text-3xl font-bold mb-4">Ready to Transform Learning?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students and teachers already using our platform to create engaging, personalized learning
            experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gradient-primary text-primary-foreground">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline">
              Request School Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-800 text-white py-12">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Trophy className="h-6 w-6" />
                <span className="font-poppins text-lg font-bold">K-12 EduTech</span>
              </div>
              <p className="text-sm opacity-90">
                Global K-12 hybrid learning platform with gamified, AI-personalized education.
              </p>
            </div>

            <div>
              <h3 className="font-poppins font-semibold mb-4">Programs</h3>
              <ul className="space-y-2 text-sm opacity-90">
                <li>
                  <a href="#" className="hover:opacity-100">
                    Grades 1-2
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Grades 3-5
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Grades 6-8
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Grades 9-12
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-poppins font-semibold mb-4">For Educators</h3>
              <ul className="space-y-2 text-sm opacity-90">
                <li>
                  <a href="#" className="hover:opacity-100">
                    Teacher Dashboard
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Curriculum Tools
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Analytics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Training
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-poppins font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm opacity-90">
                <li>
                  <a href="#" className="hover:opacity-100">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-90">
            <p>&copy; 2025 K-12 EduTech Learning Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button className="bg-green-500 hover:bg-green-600 text-white rounded-full w-16 h-16 p-0 shadow-lg">
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    
  </main>
  );
}
