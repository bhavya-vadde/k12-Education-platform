import React from "react";
import Link from "next/link";
import { BookOpen, Users, GraduationCap } from "lucide-react";

// -------------------- Dashboard Selection --------------------
const DashboardSelection: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Digital Learning Platform
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose your dashboard to get started on your learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Student Dashboard Card */}
          <Link href="/student" className="group">
            <div className="p-8 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-blue-50 to-white border-2 rounded-2xl hover:border-blue-400">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Student Dashboard</h2>
                <p className="text-gray-500">
                  Access your courses, track progress, and achieve your learning goals
                </p>
                <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg">
                  Enter Student Portal
                </button>
              </div>
            </div>
          </Link>

          {/* Parent Dashboard Card */}
          <Link href="/parent" className="group">
            <div className="p-8 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-pink-50 to-white border-2 rounded-2xl hover:border-pink-400">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Parent Dashboard</h2>
                <p className="text-gray-500">
                  Monitor your child's progress and stay connected with their education
                </p>
                <button className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg">
                  Enter Parent Portal
                </button>
              </div>
            </div>
          </Link>

          {/* Teacher Dashboard Card */}
          <Link href="/teacher" className="group">
            <div className="p-8 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-green-50 to-white border-2 rounded-2xl hover:border-green-400">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Teacher Dashboard</h2>
                <p className="text-gray-500">
                  Manage classes, create content, and support student learning
                </p>
                <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg">
                  Enter Teacher Portal
                </button>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

// -------------------- Student Dashboard --------------------
const StudentDashboard: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">🎓 Student Dashboard</h1>
      <p className="text-gray-600 mb-6">
        Access your courses, track progress, and attempt quizzes.
      </p>
      <Link href="/">
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
          Back to Main Dashboard
        </button>
      </Link>
    </div>
  );
};

// -------------------- Parent Dashboard --------------------
const ParentDashboard: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 to-white">
      <h1 className="text-4xl font-bold text-pink-700 mb-4">👨‍👩‍👧 Parent Dashboard</h1>
      <p className="text-gray-600 mb-6">
        Monitor your child’s learning and communicate with teachers.
      </p>
      <Link href="/">
        <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg">
          Back to Main Dashboard
        </button>
      </Link>
    </div>
  );
};

// -------------------- Teacher Dashboard --------------------
const TeacherDashboard: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-white">
      <h1 className="text-4xl font-bold text-green-700 mb-4">🧑‍🏫 Teacher Dashboard</h1>
      <p className="text-gray-600 mb-6">
        Manage your classes, create lessons, and review student progress.
      </p>
      <Link href="/">
        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
          Back to Main Dashboard
        </button>
      </Link>
    </div>
  );
};

// In Next.js, this file is the page component for `/dashboard`.
// Use client-side links to other routes; nested routes should have their own pages.
export default DashboardSelection;
