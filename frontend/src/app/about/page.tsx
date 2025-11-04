"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Trophy,
  Brain,
  Users,
  Globe,
  Star,
  Target,
  Heart,
  Lightbulb,
  Award,
  Rocket,
  Shield,
} from "lucide-react"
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

const features = [
  {
    icon: Brain,
    title: "AI-Powered Personalization",
    description:
      "Advanced algorithms adapt to each student's learning style, pace, and preferences to create truly personalized educational experiences.",
  },
  {
    icon: Trophy,
    title: "Gamified Learning Journey",
    description:
      "Transform education into an adventure with quests, badges, leaderboards, and rewards that motivate students to excel.",
  },
  {
    icon: Target,
    title: "Comprehensive Progress Tracking",
    description:
      "Real-time analytics and detailed reports help students, parents, and teachers monitor progress and identify areas for improvement.",
  },
  {
    icon: Rocket,
    title: "Future-Ready Skills",
    description:
      "Curriculum designed to prepare students for tomorrow's challenges with critical thinking, creativity, and digital literacy.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="gradient-hero text-primary-foreground py-20">
        <div className="container mx-auto flex flex-col items-center text-center">
          <h1 className="font-poppins text-4xl md:text-6xl font-bold mb-6">Transforming Education for Every Student</h1>
          <p className="text-lg md:text-xl mb-8 max-w-4xl mx-auto opacity-90">
            We believe every child deserves access to world-class education that adapts to their unique needs,
            celebrates their achievements, and prepares them for a bright future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/programs">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90">
                Explore Our Programs
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              To democratize quality education by creating an innovative, inclusive, and inspiring learning platform
              that empowers students from Grades 1-12 to reach their full potential, regardless of their location,
              background, or learning style.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <Card className="text-left">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-green-400 rounded-lg flex items-center justify-center mb-4">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="font-poppins">For Students</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Discover your passion for learning through interactive content, personalized pathways, and
                    achievements that celebrate your unique journey.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="text-left">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="font-poppins">For Families</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Stay connected to your child's educational journey with transparent progress tracking, regular
                    updates, and tools to support learning at home.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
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

      {/* Achievements */}
      <section className="py-16">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold mb-4">Our Impact</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Numbers that reflect our commitment to educational excellence and global reach
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* Inspirational Quote */}
      <section className="py-16 bg-gradient-to-r from-blue-400 to-green-400 text-white">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="max-w-4xl mx-auto">
            <blockquote className="text-2xl md:text-3xl font-poppins font-medium mb-6 leading-relaxed">
              "Education is the most powerful weapon which you can use to change the world. We're putting that power in
              the hands of every student."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="font-semibold">K-12 Hybrid Learning Team</div>
                <div className="text-sm opacity-80">Inspired by Nelson Mandela</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto flex flex-col items-center text-center">
          <h2 className="font-poppins text-3xl font-bold mb-6">Ready to Start Your Learning Journey?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students and families who have already discovered the joy of personalized, engaging
            education with our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/programs">
              <Button size="lg" className="gradient-primary text-primary-foreground">
                Explore Programs
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
