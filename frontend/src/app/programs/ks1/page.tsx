"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Clock, ArrowLeft, Play, Check, X } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"
import { useState } from "react"

const subjectMCQs = {
  English: [
    { question: "What letter comes after 'B'?", options: ["A", "C", "D", "E"], correct: 1 },
    { question: "Which word rhymes with 'hat'?", options: ["dog", "cat", "sun", "car"], correct: 1 },
    { question: "How many letters are in 'sun'?", options: ["2", "3", "4", "5"], correct: 1 },
    { question: "What sound does 'C' make?", options: ["buh", "cuh", "duh", "fuh"], correct: 1 },
    { question: "Which is a vowel?", options: ["B", "C", "I", "F"], correct: 2 },
    {
      question: "What comes at the end of a question?",
      options: ["comma", "period", "question mark", "exclamation"],
      correct: 2,
    },
    { question: "Which word starts with 'M'?", options: ["cat", "dog", "moon", "hat"], correct: 2 },
    { question: "How do you spell the number 'one'?", options: ["won", "wun", "one", "oun"], correct: 2 },
    { question: "What do we call a baby dog?", options: ["puppy", "kitten", "calf", "chick"], correct: 0 },
    { question: "Which letter is silent in 'lamb'?", options: ["l", "a", "m", "b"], correct: 3 },
  ],
  Mathematics: [
    { question: "What is 3 + 2?", options: ["4", "5", "6", "7"], correct: 1 },
    { question: "How many sides does a square have?", options: ["2", "3", "4", "5"], correct: 2 },
    { question: "What is 8 - 3?", options: ["4", "5", "6", "7"], correct: 1 },
    { question: "Which number comes before 10?", options: ["8", "9", "11", "12"], correct: 1 },
    { question: "How many pence in a pound?", options: ["50", "100", "200", "500"], correct: 1 },
    { question: "What is 2 × 3?", options: ["5", "6", "7", "8"], correct: 1 },
    { question: "Which is the smallest number?", options: ["7", "3", "9", "5"], correct: 1 },
    { question: "How many minutes in an hour?", options: ["30", "45", "60", "90"], correct: 2 },
    { question: "What shape has no corners?", options: ["square", "triangle", "circle", "rectangle"], correct: 2 },
    { question: "What is half of 10?", options: ["3", "4", "5", "6"], correct: 2 },
  ],
  Science: [
    { question: "What do plants need to grow?", options: ["chocolate", "sunlight", "toys", "books"], correct: 1 },
    { question: "How many legs does a cat have?", options: ["2", "4", "6", "8"], correct: 1 },
    { question: "What season comes after spring?", options: ["winter", "autumn", "summer", "spring"], correct: 2 },
    { question: "Where do birds live?", options: ["water", "underground", "trees", "caves"], correct: 2 },
    { question: "What do we use to hear?", options: ["eyes", "nose", "ears", "mouth"], correct: 2 },
    { question: "What sound does a sheep make?", options: ["moo", "woof", "baa", "chirp"], correct: 2 },
    { question: "What do we call baby frogs?", options: ["puppies", "tadpoles", "chicks", "calves"], correct: 1 },
    { question: "How many seasons are there?", options: ["2", "3", "4", "5"], correct: 2 },
    { question: "What do fish use to breathe?", options: ["lungs", "gills", "nose", "mouth"], correct: 1 },
    { question: "What colour is grass?", options: ["blue", "red", "green", "yellow"], correct: 2 },
  ],
  "Art & Design": [
    {
      question: "What are the primary colours?",
      options: ["red, blue, yellow", "green, purple, orange", "black, white, gray", "pink, brown, tan"],
      correct: 0,
    },
    { question: "What do you use to paint?", options: ["fork", "paintbrush", "spoon", "knife"], correct: 1 },
    {
      question: "What colour do you get mixing red and blue?",
      options: ["green", "orange", "purple", "yellow"],
      correct: 2,
    },
    {
      question: "What do we call a picture of a person?",
      options: ["landscape", "portrait", "still life", "abstract"],
      correct: 1,
    },
    { question: "What tool do we use to draw?", options: ["hammer", "pencil", "scissors", "ruler"], correct: 1 },
    {
      question: "What colour do you get mixing blue and yellow?",
      options: ["purple", "orange", "green", "red"],
      correct: 2,
    },
    {
      question: "What do we call art made from clay?",
      options: ["painting", "drawing", "pottery", "collage"],
      correct: 2,
    },
    { question: "What do we use to cut paper?", options: ["scissors", "spoon", "brush", "pencil"], correct: 0 },
    {
      question: "What colour do you get mixing yellow and red?",
      options: ["green", "orange", "purple", "blue"],
      correct: 1,
    },
    {
      question: "What do we call a picture of nature?",
      options: ["portrait", "landscape", "still life", "abstract"],
      correct: 1,
    },
  ],
  Computing: [
    {
      question: "What do you use to click on a computer?",
      options: ["keyboard", "mouse", "monitor", "speaker"],
      correct: 1,
    },
    { question: "What do you use to type?", options: ["mouse", "keyboard", "monitor", "speaker"], correct: 1 },
    { question: "What shows pictures on a computer?", options: ["keyboard", "mouse", "screen", "speaker"], correct: 2 },
    { question: "What do you press for a space?", options: ["enter", "shift", "spacebar", "delete"], correct: 2 },
    { question: "What makes capital letters?", options: ["spacebar", "shift", "enter", "delete"], correct: 1 },
    { question: "What starts a new line?", options: ["spacebar", "shift", "enter", "delete"], correct: 2 },
    { question: "What removes letters?", options: ["spacebar", "shift", "enter", "delete"], correct: 3 },
    {
      question: "What are computer programs called?",
      options: ["hardware", "software", "mouse", "keyboard"],
      correct: 1,
    },
    { question: "What is the computer's brain?", options: ["monitor", "keyboard", "processor", "mouse"], correct: 2 },
    { question: "What makes computer sounds?", options: ["monitor", "keyboard", "mouse", "speakers"], correct: 3 },
  ],
  "Design & Technology": [
    { question: "What tool cuts wood?", options: ["hammer", "saw", "screwdriver", "ruler"], correct: 1 },
    { question: "What joins pieces together?", options: ["saw", "hammer", "glue", "ruler"], correct: 2 },
    { question: "What measures things?", options: ["hammer", "saw", "screwdriver", "ruler"], correct: 3 },
    { question: "What makes holes?", options: ["drill", "saw", "glue", "ruler"], correct: 0 },
    { question: "What smooths rough edges?", options: ["hammer", "sandpaper", "glue", "ruler"], correct: 1 },
    { question: "What draws straight lines?", options: ["hammer", "saw", "screwdriver", "ruler"], correct: 3 },
    { question: "What fastens screws?", options: ["hammer", "saw", "screwdriver", "ruler"], correct: 2 },
    { question: "What hits nails?", options: ["hammer", "saw", "screwdriver", "ruler"], correct: 0 },
    { question: "What protects your eyes?", options: ["gloves", "apron", "safety glasses", "hat"], correct: 2 },
    { question: "What protects your hands?", options: ["gloves", "apron", "safety glasses", "hat"], correct: 0 },
  ],
  Geography: [
    {
      question: "What is the UK's capital city?",
      options: ["Manchester", "Birmingham", "London", "Liverpool"],
      correct: 2,
    },
    { question: "How many countries in the UK?", options: ["2", "3", "4", "5"], correct: 2 },
    { question: "What surrounds the UK?", options: ["mountains", "desert", "water", "forest"], correct: 2 },
    { question: "What do we call a large area of water?", options: ["hill", "mountain", "river", "sea"], correct: 3 },
    { question: "What flows from mountains to sea?", options: ["hill", "mountain", "river", "desert"], correct: 2 },
    { question: "What is higher than a hill?", options: ["valley", "mountain", "river", "sea"], correct: 1 },
    {
      question: "What do we call our local area?",
      options: ["country", "continent", "community", "world"],
      correct: 2,
    },
    { question: "What shows directions on a map?", options: ["key", "compass", "scale", "title"], correct: 1 },
    { question: "What country is north of England?", options: ["Wales", "Ireland", "Scotland", "France"], correct: 2 },
    {
      question: "What do we call weather over time?",
      options: ["temperature", "climate", "season", "forecast"],
      correct: 1,
    },
  ],
  History: [
    {
      question: "Who lived in castles long ago?",
      options: ["farmers", "knights", "shopkeepers", "teachers"],
      correct: 1,
    },
    { question: "What did people use before cars?", options: ["planes", "trains", "horses", "bikes"], correct: 2 },
    {
      question: "Who was a famous nurse?",
      options: ["Florence Nightingale", "Queen Victoria", "Mary Seacole", "Both A and C"],
      correct: 3,
    },
    {
      question: "What did people use before electricity?",
      options: ["computers", "candles", "televisions", "radios"],
      correct: 1,
    },
    { question: "When was the Great Fire of London?", options: ["1566", "1666", "1766", "1866"], correct: 1 },
    { question: "What did Vikings travel in?", options: ["cars", "planes", "longships", "trains"], correct: 2 },
    { question: "Who built Hadrian's Wall?", options: ["Vikings", "Romans", "Saxons", "Normans"], correct: 1 },
    { question: "What did people use before phones?", options: ["emails", "letters", "texts", "videos"], correct: 1 },
    { question: "Who lived in Britain before Romans?", options: ["Vikings", "Saxons", "Celts", "Normans"], correct: 2 },
    {
      question: "What did children play with long ago?",
      options: ["video games", "wooden toys", "tablets", "computers"],
      correct: 1,
    },
  ],
  Music: [
    { question: "How many strings does a guitar have?", options: ["4", "5", "6", "7"], correct: 2 },
    { question: "What do you use to play piano?", options: ["feet", "fingers", "elbows", "nose"], correct: 1 },
    { question: "What is the loudest instrument?", options: ["flute", "violin", "drums", "triangle"], correct: 2 },
    { question: "What do you call a group of singers?", options: ["band", "choir", "orchestra", "solo"], correct: 1 },
    { question: "What instrument do you blow?", options: ["guitar", "piano", "drums", "recorder"], correct: 3 },
    { question: "What do we call fast music?", options: ["slow", "quiet", "quick", "loud"], correct: 2 },
    { question: "What has strings and a bow?", options: ["piano", "drums", "violin", "flute"], correct: 2 },
    { question: "What do we call very quiet music?", options: ["forte", "piano", "allegro", "andante"], correct: 1 },
    { question: "How many beats in 4/4 time?", options: ["2", "3", "4", "5"], correct: 2 },
    { question: "What do we call the tune?", options: ["rhythm", "melody", "harmony", "tempo"], correct: 1 },
  ],
  "Physical Education": [
    { question: "How many players in a football team?", options: ["9", "10", "11", "12"], correct: 2 },
    {
      question: "What do you kick in football?",
      options: ["rugby ball", "tennis ball", "football", "basketball"],
      correct: 2,
    },
    { question: "How many stumps in cricket?", options: ["2", "3", "4", "5"], correct: 1 },
    { question: "What do you hit a cricket ball with?", options: ["racket", "bat", "stick", "club"], correct: 1 },
    { question: "How many points for a try in rugby?", options: ["3", "4", "5", "6"], correct: 2 },
    {
      question: "What sport uses a net and shuttlecock?",
      options: ["tennis", "badminton", "volleyball", "squash"],
      correct: 1,
    },
    { question: "How many holes on a golf course?", options: ["9", "12", "15", "18"], correct: 3 },
    { question: "What do you wear for running?", options: ["sandals", "trainers", "boots", "slippers"], correct: 1 },
    { question: "How many sets in tennis?", options: ["2", "3", "4", "5"], correct: 1 },
    { question: "What do you use for tennis?", options: ["bat", "stick", "racket", "club"], correct: 2 },
  ],
}

const subjects = [
  {
    name: "English",
    lessons: 45,
    duration: "6 months",
    difficulty: "Beginner",
    description: "Reading, writing, speaking and listening skills",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Mathematics",
    lessons: 40,
    duration: "6 months",
    difficulty: "Beginner",
    description: "Number, measurement, geometry and statistics",
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Science",
    lessons: 30,
    duration: "4 months",
    difficulty: "Beginner",
    description: "Plants, animals, materials and seasonal changes",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Art & Design",
    lessons: 25,
    duration: "4 months",
    difficulty: "Beginner",
    description: "Drawing, painting, sculpture and craft",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Computing",
    lessons: 20,
    duration: "3 months",
    difficulty: "Beginner",
    description: "Understanding technology and creating digital content",
    color: "bg-teal-100 text-teal-700",
  },
  {
    name: "Design & Technology",
    lessons: 20,
    duration: "3 months",
    difficulty: "Beginner",
    description: "Designing and making products",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Geography",
    lessons: 25,
    duration: "4 months",
    difficulty: "Beginner",
    description: "Locational knowledge and human/physical geography",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "History",
    lessons: 25,
    duration: "4 months",
    difficulty: "Beginner",
    description: "Changes within living memory and significant events",
    color: "bg-red-100 text-red-700",
  },
  {
    name: "Music",
    lessons: 20,
    duration: "3 months",
    difficulty: "Beginner",
    description: "Singing, playing instruments and listening",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Physical Education",
    lessons: 30,
    duration: "6 months",
    difficulty: "Beginner",
    description: "Master basic movements and team games",
    color: "bg-emerald-100 text-emerald-700",
  },
]

export default function KS1Page() {
  const [activeSubject, setActiveSubject] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>([])

  const startLearning = (subjectName: string) => {
    setActiveSubject(subjectName)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setAnsweredQuestions(new Array(10).fill(false))
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const submitAnswer = () => {
    if (selectedAnswer === null || !activeSubject) return

    const mcqs = subjectMCQs[activeSubject as keyof typeof subjectMCQs]
    const currentMCQ = mcqs[currentQuestion]
    const isCorrect = selectedAnswer === currentMCQ.correct

    if (isCorrect) {
      setScore(score + 1)
    }

    const newAnsweredQuestions = [...answeredQuestions]
    newAnsweredQuestions[currentQuestion] = true
    setAnsweredQuestions(newAnsweredQuestions)
    setShowExplanation(true)
  }

  const nextQuestion = () => {
    if (currentQuestion < 9) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    }
  }

  const finishQuiz = () => {
    setActiveSubject(null)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setAnsweredQuestions([])
  }

  const backToSubjects = () => {
    setActiveSubject(null)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setAnsweredQuestions([])
  }

  if (activeSubject) {
    const mcqs = subjectMCQs[activeSubject as keyof typeof subjectMCQs]
    const currentMCQ = mcqs[currentQuestion]
    const isCorrect = selectedAnswer === currentMCQ.correct
    const progressPercentage = ((currentQuestion + (showExplanation ? 1 : 0)) / 10) * 100

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={backToSubjects}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Subjects
              </button>
              <span className="text-sm text-gray-500">Question {currentQuestion + 1} of 10</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{activeSubject} Learning</h1>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>

            <Card className="mb-6">
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">{currentMCQ.question}</h2>

                <div className="space-y-3 mb-6">
                  {currentMCQ.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => !showExplanation && handleAnswerSelect(index)}
                      disabled={showExplanation}
                      className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                        showExplanation
                          ? index === currentMCQ.correct
                            ? "border-green-500 bg-green-50 text-green-800"
                            : selectedAnswer === index
                              ? "border-red-500 bg-red-50 text-red-800"
                              : "border-gray-200 bg-gray-50 text-gray-600"
                          : selectedAnswer === index
                            ? "border-blue-500 bg-blue-50 text-blue-800"
                            : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">
                          {String.fromCharCode(65 + index)}. {option}
                        </span>
                        {showExplanation && (
                          <>
                            {index === currentMCQ.correct && <Check className="h-5 w-5 text-green-600" />}
                            {selectedAnswer === index && index !== currentMCQ.correct && (
                              <X className="h-5 w-5 text-red-600" />
                            )}
                          </>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {!showExplanation && selectedAnswer !== null && (
                  <div className="flex justify-center">
                    <Button onClick={submitAnswer} className="bg-green-600 hover:bg-green-700 text-white px-8">
                      Submit Answer
                    </Button>
                  </div>
                )}

                {showExplanation && (
                  <div className="space-y-4">
                    <div
                      className={`p-4 rounded-lg ${
                        isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
                      }`}
                    >
                      <div className="flex items-center mb-2">
                        {isCorrect ? (
                          <Check className="h-5 w-5 text-green-600 mr-2" />
                        ) : (
                          <X className="h-5 w-5 text-red-600 mr-2" />
                        )}
                        <span className={`font-semibold ${isCorrect ? "text-green-800" : "text-red-800"}`}>
                          {isCorrect ? "Correct!" : "Incorrect"}
                        </span>
                      </div>
                      {!isCorrect && (
                        <p className="text-sm text-gray-700">
                          The correct answer is <strong>{currentMCQ.options[currentMCQ.correct]}</strong>.
                        </p>
                      )}
                    </div>

                    <div className="flex justify-center">
                      {currentQuestion < 9 ? (
                        <Button onClick={nextQuestion} className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                          Next Question
                        </Button>
                      ) : (
                        <div className="text-center space-y-4">
                          <div className="p-4 bg-blue-50 rounded-lg">
                            <h3 className="font-semibold text-blue-800 mb-2">Quiz Complete!</h3>
                            <p className="text-blue-700">
                              Your final score: <strong>{score} out of 10</strong>
                            </p>
                          </div>
                          <Button onClick={finishQuiz} className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                            Back to Subjects
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-400 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <Link
            href="/programs"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Programs
          </Link>

          <div className="flex flex-col items-center text-center">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6 text-white">Key Stage 1</h1>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-white/90">
              Foundation learning for ages 5-7. Building essential skills in literacy, numeracy and creative subjects
              through engaging activities and play-based learning.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Ages 5-7</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">10 Core Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Foundation Level</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-blue-400 to-blue-600">
                      <BookOpen className="h-5 w-5 text-white" />
                    </div>
                    <Badge className={subject.color}>{subject.difficulty}</Badge>
                  </div>
                  <CardTitle className="font-poppins text-lg text-gray-900">{subject.name}</CardTitle>
                  <CardDescription className="text-sm text-gray-600">{subject.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center">
                      <BookOpen className="mr-1 h-4 w-4" />
                      {subject.lessons} lessons
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-1 h-4 w-4" />
                      {subject.duration}
                    </div>
                  </div>

                  <Button
                    className="w-full bg-gradient-to-r from-blue-400 to-blue-600 text-white hover:from-blue-500 hover:to-blue-700 group"
                    onClick={() => startLearning(subject.name)}
                  >
                    <Play className="mr-2 h-4 w-4" />
                    Start Learning
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
