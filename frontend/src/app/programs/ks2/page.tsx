"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Clock, ArrowLeft, Play, Check, X } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"
import { useState } from "react"

type MCQ = {
  question: string
  options: string[]
  correct: number
  explanation?: string
}

const subjectMCQs: Record<string, MCQ[]> = {
  English: [
    {
      question: "What is a noun?",
      options: ["action word", "describing word", "naming word", "joining word"],
      correct: 2,
      explanation: "A noun is a naming word that identifies people, places, things, or ideas.",
    },
    {
      question: "What is a verb?",
      options: ["action word", "describing word", "naming word", "joining word"],
      correct: 0,
      explanation: "A verb is an action word that describes what someone or something does.",
    },
    {
      question: "What is an adjective?",
      options: ["action word", "describing word", "naming word", "joining word"],
      correct: 1,
      explanation: "An adjective is a describing word that tells us more about a noun.",
    },
    {
      question: "What punctuation ends a question?",
      options: ["full stop", "comma", "question mark", "exclamation mark"],
      correct: 2,
      explanation: "A question mark (?) is used at the end of sentences that ask something.",
    },
    {
      question: "What is the past tense of 'run'?",
      options: ["running", "runs", "ran", "runned"],
      correct: 2,
      explanation: "'Ran' is the correct past tense of 'run'. 'Runned' is not a real word.",
    },
    {
      question: "What is a synonym for 'big'?",
      options: ["small", "large", "tiny", "little"],
      correct: 1,
      explanation: "A synonym is a word with the same meaning. 'Large' means the same as 'big'.",
    },
    {
      question: "What is an antonym for 'hot'?",
      options: ["warm", "cold", "cool", "freezing"],
      correct: 1,
      explanation: "An antonym is a word with the opposite meaning. 'Cold' is the opposite of 'hot'.",
    },
    {
      question: "What is alliteration?",
      options: ["rhyming words", "repeated sounds", "long sentences", "short words"],
      correct: 1,
      explanation: "Alliteration is when words start with the same sound, like 'big blue balloon'.",
    },
    {
      question: "What is a simile?",
      options: ["comparison using like/as", "giving human qualities", "exaggeration", "opposite meaning"],
      correct: 0,
      explanation: "A simile compares two things using 'like' or 'as', such as 'brave as a lion'.",
    },
    {
      question: "What is the plural of 'child'?",
      options: ["childs", "childes", "children", "child's"],
      correct: 2,
      explanation: "'Children' is the correct plural form of 'child'. It's an irregular plural.",
    },
  ],
  Mathematics: [
    { question: "What is 25 × 4?", options: ["90", "100", "110", "120"], correct: 1 },
    { question: "What is 3/4 as a decimal?", options: ["0.25", "0.5", "0.75", "1.25"], correct: 2 },
    { question: "What is the area of a 5×6 rectangle?", options: ["11", "22", "30", "36"], correct: 2 },
    { question: "What is 144 ÷ 12?", options: ["11", "12", "13", "14"], correct: 1 },
    { question: "What is 2/3 + 1/3?", options: ["2/6", "3/6", "3/3", "4/3"], correct: 2 },
    { question: "What is the perimeter of a 4×3 rectangle?", options: ["7", "12", "14", "16"], correct: 2 },
    { question: "What is 15% of 200?", options: ["15", "20", "25", "30"], correct: 3 },
    { question: "What is the next number: 2, 4, 8, 16, ?", options: ["24", "28", "32", "36"], correct: 2 },
    { question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], correct: 1 },
    { question: "What is 7²?", options: ["14", "21", "49", "56"], correct: 2 },
  ],
  Science: [
    {
      question: "What do plants make during photosynthesis?",
      options: ["carbon dioxide", "oxygen", "nitrogen", "hydrogen"],
      correct: 1,
      explanation: "During photosynthesis, plants produce oxygen.",
    },
    { question: "What is the hardest natural substance?", options: ["gold", "iron", "diamond", "silver"], correct: 2 },
    { question: "How many bones are in an adult human body?", options: ["106", "206", "306", "406"], correct: 1 },
    {
      question: "What gas do we breathe out?",
      options: ["oxygen", "nitrogen", "carbon dioxide", "hydrogen"],
      correct: 2,
      explanation: "We breathe out carbon dioxide.",
    },
    {
      question: "What is the centre of an atom called?",
      options: ["electron", "proton", "neutron", "nucleus"],
      correct: 3,
      explanation: "The centre of an atom is called the nucleus.",
    },
    { question: "What is the fastest land animal?", options: ["lion", "cheetah", "leopard", "tiger"], correct: 1 },
    { question: "What is water's chemical formula?", options: ["H2O", "CO2", "O2", "H2O2"], correct: 0 },
    { question: "What planet is closest to the Sun?", options: ["Venus", "Earth", "Mercury", "Mars"], correct: 2 },
    {
      question: "What is the process of water turning to vapour?",
      options: ["condensation", "evaporation", "precipitation", "sublimation"],
      correct: 1,
      explanation: "Evaporation is the process of water turning into vapour.",
    },
    { question: "What type of animal is a whale?", options: ["fish", "reptile", "mammal", "amphibian"], correct: 2 },
  ],
  "Art & Design": [
    { question: "Who painted the Mona Lisa?", options: ["Picasso", "Van Gogh", "Da Vinci", "Monet"], correct: 2 },
    {
      question: "What are complementary colours?",
      options: ["same colours", "opposite colours", "light colours", "dark colours"],
      correct: 1,
      explanation: "Complementary colours are opposite colours.",
    },
    {
      question: "What is a self-portrait?",
      options: ["painting of nature", "painting of yourself", "painting of animals", "painting of objects"],
      correct: 1,
      explanation: "A self-portrait is a painting of yourself.",
    },
    {
      question: "What is perspective in art?",
      options: ["colour mixing", "showing depth", "brush technique", "paper type"],
      correct: 1,
      explanation: "Perspective in art shows depth.",
    },
    { question: "What is a primary colour?", options: ["orange", "purple", "green", "red"], correct: 3 },
    {
      question: "What is shading used for?",
      options: ["adding colour", "showing light/dark", "making patterns", "drawing lines"],
      correct: 1,
      explanation: "Shading is used to show light and dark.",
    },
    {
      question: "What is a landscape painting?",
      options: ["people", "nature scenes", "buildings", "animals"],
      correct: 1,
      explanation: "A landscape painting features nature scenes.",
    },
    { question: "What is texture in art?", options: ["colour", "shape", "surface feel", "size"], correct: 2 },
    {
      question: "What is symmetry?",
      options: ["different sides", "balanced sides", "curved lines", "straight lines"],
      correct: 1,
      explanation: "Symmetry involves balanced sides.",
    },
    {
      question: "What is a collage?",
      options: ["one material", "mixed materials", "only paper", "only paint"],
      correct: 1,
      explanation: "A collage is made from mixed materials.",
    },
  ],
  Computing: [
    {
      question: "What does CPU stand for?",
      options: [
        "Computer Personal Unit",
        "Central Processing Unit",
        "Central Personal Unit",
        "Computer Processing Unit",
      ],
      correct: 1,
      explanation: "CPU stands for Central Processing Unit.",
    },
    {
      question: "What is an algorithm?",
      options: ["a computer", "a program", "step-by-step instructions", "a website"],
      correct: 2,
      explanation: "An algorithm is step-by-step instructions.",
    },
    {
      question: "What is debugging?",
      options: ["writing code", "fixing errors", "running programs", "saving files"],
      correct: 1,
      explanation: "Debugging is fixing errors.",
    },
    {
      question: "What is the internet?",
      options: ["a computer", "a program", "network of networks", "a website"],
      correct: 2,
      explanation: "The internet is a network of networks.",
    },
    {
      question: "What is a loop in programming?",
      options: ["ending code", "repeating code", "starting code", "saving code"],
      correct: 1,
      explanation: "A loop in programming is repeating code.",
    },
    {
      question: "What is a variable?",
      options: ["fixed number", "storage for data", "type of computer", "programming language"],
      correct: 1,
      explanation: "A variable is storage for data.",
    },
    {
      question: "What does WWW stand for?",
      options: ["World Wide Web", "World Web Wide", "Wide World Web", "Web World Wide"],
      correct: 0,
      explanation: "WWW stands for World Wide Web.",
    },
    {
      question: "What is a browser?",
      options: ["search engine", "web viewer", "email program", "game software"],
      correct: 1,
      explanation: "A browser is a web viewer.",
    },
    {
      question: "What is coding?",
      options: ["using computers", "writing instructions", "playing games", "sending emails"],
      correct: 1,
      explanation: "Coding is writing instructions.",
    },
    {
      question: "What is input?",
      options: ["computer output", "data going in", "screen display", "printer result"],
      correct: 1,
      explanation: "Input is data going in.",
    },
  ],
  "Design & Technology": [
    {
      question: "What is a mechanism?",
      options: ["decoration", "moving parts", "colour scheme", "material type"],
      correct: 1,
      explanation: "A mechanism involves moving parts.",
    },
    {
      question: "What is a prototype?",
      options: ["final product", "first attempt", "broken item", "expensive version"],
      correct: 1,
      explanation: "A prototype is the first attempt.",
    },
    {
      question: "What makes a structure stable?",
      options: ["colour", "weight", "strong base", "decoration"],
      correct: 2,
      explanation: "A strong base makes a structure stable.",
    },
    {
      question: "What is ergonomics?",
      options: ["decoration", "comfort of use", "cost of making", "colour choice"],
      correct: 1,
      explanation: "Ergonomics is about comfort of use.",
    },
    {
      question: "What is a cam?",
      options: ["straight mover", "rotating part", "fixed joint", "flexible material"],
      correct: 1,
      explanation: "A cam is a rotating part.",
    },
    { question: "What is evaluation?", options: ["making", "planning", "judging success", "decorating"], correct: 2 },
    {
      question: "What is a lever?",
      options: ["turning wheel", "rigid bar", "flexible rope", "round ball"],
      correct: 1,
      explanation: "A lever is a rigid bar.",
    },
    {
      question: "What is sustainability?",
      options: ["expensive materials", "environmental care", "quick making", "bright colours"],
      correct: 1,
      explanation: "Sustainability involves environmental care.",
    },
    {
      question: "What is a pulley?",
      options: ["wheel and rope", "straight rod", "flat surface", "sharp edge"],
      correct: 0,
      explanation: "A pulley is a wheel and rope.",
    },
    {
      question: "What is quality control?",
      options: ["making quickly", "checking standards", "using cheap materials", "bright decoration"],
      correct: 1,
      explanation: "Quality control is checking standards.",
    },
  ],
  Geography: [
    { question: "What is the UK's longest river?", options: ["Thames", "Severn", "Trent", "Mersey"], correct: 1 },
    {
      question: "What is the UK's highest mountain?",
      options: ["Snowdon", "Scafell Pike", "Ben Nevis", "Helvellyn"],
      correct: 2,
    },
    { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
    {
      question: "What is the equator?",
      options: ["line around Earth", "highest mountain", "deepest ocean", "largest desert"],
      correct: 0,
      explanation: "The equator is a line around Earth.",
    },
    {
      question: "What is climate?",
      options: ["today's weather", "average weather", "wind direction", "temperature now"],
      correct: 1,
      explanation: "Climate is average weather.",
    },
    {
      question: "What is a peninsula?",
      options: ["island", "land surrounded by water on 3 sides", "mountain", "river"],
      correct: 1,
      explanation: "A peninsula is land surrounded by water on 3 sides.",
    },
    {
      question: "What is erosion?",
      options: ["building up", "wearing away", "growing plants", "making maps"],
      correct: 1,
      explanation: "Erosion is wearing away.",
    },
    {
      question: "What is the water cycle?",
      options: ["river flow", "ocean currents", "water movement in nature", "rain patterns"],
      correct: 2,
      explanation: "The water cycle is water movement in nature.",
    },
    {
      question: "What is a settlement?",
      options: ["mountain", "river", "place people live", "type of weather"],
      correct: 2,
      explanation: "A settlement is a place people live.",
    },
    {
      question: "What is trade?",
      options: ["making maps", "buying and selling", "growing food", "building houses"],
      correct: 1,
      explanation: "Trade is buying and selling.",
    },
  ],
  History: [
    {
      question: "When was the Stone Age?",
      options: ["1000 years ago", "3000 years ago", "10000 years ago", "100000 years ago"],
      correct: 2,
      explanation: "The Stone Age started around 10000 years ago.",
    },
    {
      question: "Who built Stonehenge?",
      options: ["Romans", "Vikings", "Stone Age people", "Anglo-Saxons"],
      correct: 2,
      explanation: "Stonehenge was built by Stone Age people.",
    },
    { question: "When did Romans invade Britain?", options: ["55 BC", "43 AD", "410 AD", "1066 AD"], correct: 1 },
    { question: "What did Romans build?", options: ["castles", "roads", "cathedrals", "windmills"], correct: 1 },
    {
      question: "Who were the Anglo-Saxons?",
      options: ["Roman soldiers", "Viking raiders", "Germanic tribes", "Celtic warriors"],
      correct: 2,
      explanation: "The Anglo-Saxons were Germanic tribes.",
    },
    { question: "When did Vikings first raid Britain?", options: ["793 AD", "1066 AD", "410 AD", "55 BC"], correct: 0 },
    {
      question: "What were Viking ships called?",
      options: ["galleons", "longships", "caravels", "frigates"],
      correct: 1,
      explanation: "Viking ships were called longships.",
    },
    {
      question: "What is archaeology?",
      options: ["studying stars", "studying past", "studying animals", "studying plants"],
      correct: 1,
      explanation: "Archaeology is studying the past.",
    },
    { question: "What is a timeline?", options: ["clock", "calendar", "events in order", "map"], correct: 2 },
    {
      question: "What are primary sources?",
      options: ["textbooks", "websites", "original evidence", "teacher notes"],
      correct: 2,
      explanation: "Primary sources are original evidence.",
    },
  ],
  Languages: [
    {
      question: "How do you say 'hello' in French?",
      options: ["au revoir", "bonjour", "merci", "s'il vous plaît"],
      correct: 1,
      explanation: "'Bonjour' means 'hello' in French.",
    },
    {
      question: "How do you say 'thank you' in Spanish?",
      options: ["hola", "adiós", "gracias", "por favor"],
      correct: 2,
      explanation: "'Gracias' means 'thank you' in Spanish.",
    },
    {
      question: "What does 'guten Tag' mean in German?",
      options: ["good morning", "good day", "good evening", "good night"],
      correct: 1,
      explanation: "'Guten Tag' means 'good day' in German.",
    },
    { question: "How do you say 'yes' in French?", options: ["non", "oui", "peut-être", "jamais"], correct: 1 },
    {
      question: "What does 'ciao' mean in Italian?",
      options: ["hello/goodbye", "thank you", "please", "excuse me"],
      correct: 0,
      explanation: "'Ciao' means 'hello/goodbye' in Italian.",
    },
    { question: "How do you say 'water' in Spanish?", options: ["leche", "agua", "jugo", "café"], correct: 1 },
    { question: "What does 'bitte' mean in German?", options: ["hello", "goodbye", "please", "thank you"], correct: 2 },
    { question: "How do you say 'cat' in French?", options: ["chien", "chat", "oiseau", "poisson"], correct: 1 },
    { question: "What does 'rojo' mean in Spanish?", options: ["blue", "green", "red", "yellow"], correct: 2 },
    { question: "How do you say 'school' in German?", options: ["Haus", "Schule", "Auto", "Buch"], correct: 1 },
  ],
  Music: [
    { question: "How many lines on a musical stave?", options: ["4", "5", "6", "7"], correct: 1 },
    { question: "What is the first note of the scale?", options: ["do", "re", "mi", "fa"], correct: 0 },
    { question: "What is a crotchet?", options: ["note value", "instrument", "volume", "speed"], correct: 0 },
    { question: "What is tempo?", options: ["volume", "pitch", "speed", "rhythm"], correct: 2 },
    {
      question: "What is a chord?",
      options: ["single note", "multiple notes together", "loud sound", "quiet sound"],
      correct: 1,
      explanation: "A chord is multiple notes together.",
    },
    { question: "What is pitch?", options: ["volume", "speed", "high/low sound", "rhythm"], correct: 2 },
    { question: "What is dynamics in music?", options: ["speed", "volume", "pitch", "rhythm"], correct: 1 },
    {
      question: "What is a scale?",
      options: ["instrument", "sequence of notes", "volume level", "time signature"],
      correct: 1,
      explanation: "A scale is a sequence of notes.",
    },
    {
      question: "What is rhythm?",
      options: ["pitch pattern", "volume pattern", "time pattern", "speed pattern"],
      correct: 2,
      explanation: "Rhythm is a time pattern.",
    },
    { question: "What is a melody?", options: ["rhythm", "tune", "volume", "speed"], correct: 1 },
  ],
  "Physical Education": [
    { question: "How many players in a netball team?", options: ["5", "6", "7", "8"], correct: 2 },
    {
      question: "What is a try worth in rugby?",
      options: ["3 points", "4 points", "5 points", "6 points"],
      correct: 2,
      explanation: "A try is worth 5 points in rugby.",
    },
    {
      question: "How long is a football match?",
      options: ["80 minutes", "90 minutes", "100 minutes", "110 minutes"],
      correct: 1,
      explanation: "A football match is 90 minutes long.",
    },
    { question: "What is the maximum score in ten-pin bowling?", options: ["200", "250", "300", "350"], correct: 2 },
    { question: "How many events in a decathlon?", options: ["8", "9", "10", "11"], correct: 2 },
    {
      question: "What is the distance of a marathon?",
      options: ["26.2 miles", "25.2 miles", "27.2 miles", "24.2 miles"],
      correct: 0,
      explanation: "The distance of a marathon is 26.2 miles.",
    },
    { question: "How many players in a basketball team on court?", options: ["4", "5", "6", "7"], correct: 1 },
    {
      question: "What is the height of a basketball hoop?",
      options: ["9 feet", "10 feet", "11 feet", "12 feet"],
      correct: 1,
      explanation: "The height of a basketball hoop is 10 feet.",
    },
    { question: "How many sets in a volleyball match?", options: ["3", "4", "5", "6"], correct: 2 },
    { question: "What is the standard swimming pool length?", options: ["25m", "50m", "75m", "100m"], correct: 1 },
  ],
}

const subjects = [
  {
    name: "English",
    lessons: 50,
    duration: "8 months",
    difficulty: "Elementary",
    description: "Advanced reading, writing, grammar and comprehension",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Mathematics",
    lessons: 45,
    duration: "8 months",
    difficulty: "Elementary",
    description: "Number, fractions, measurement, geometry and statistics",
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Science",
    lessons: 35,
    duration: "6 months",
    difficulty: "Elementary",
    description: "Living things, materials, forces and Earth science",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Art & Design",
    lessons: 30,
    duration: "6 months",
    difficulty: "Elementary",
    description: "Techniques, artists study and creative projects",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Computing",
    lessons: 25,
    duration: "4 months",
    difficulty: "Elementary",
    description: "Programming, digital literacy and online safety",
    color: "bg-teal-100 text-teal-700",
  },
  {
    name: "Design & Technology",
    lessons: 25,
    duration: "4 months",
    difficulty: "Elementary",
    description: "Structures, mechanisms and textiles",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Geography",
    lessons: 30,
    duration: "6 months",
    difficulty: "Elementary",
    description: "UK geography, world knowledge and fieldwork",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "History",
    lessons: 30,
    duration: "6 months",
    difficulty: "Elementary",
    description: "Stone Age to Iron Age, Romans, Anglo-Saxons and Vikings",
    color: "bg-red-100 text-red-700",
  },
  {
    name: "Languages",
    lessons: 25,
    duration: "6 months",
    difficulty: "Elementary",
    description: "Introduction to foreign language learning",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Music",
    lessons: 25,
    duration: "4 months",
    difficulty: "Elementary",
    description: "Composition, performance and music appreciation",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Physical Education",
    lessons: 35,
    duration: "8 months",
    difficulty: "Elementary",
    description: "Games, gymnastics, athletics and swimming",
    color: "bg-cyan-100 text-cyan-700",
  },
]

export default function KS2Page() {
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
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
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
                          {currentMCQ.explanation && <span className="block mt-1">{currentMCQ.explanation}</span>}
                        </p>
                      )}
                    </div>

                    <div className="flex justify-center">
                      {currentQuestion < 9 ? (
                        <Button onClick={nextQuestion} className="bg-green-600 hover:bg-green-700 text-white px-8">
                          Next Question
                        </Button>
                      ) : (
                        <div className="text-center space-y-4">
                          <div className="p-4 bg-green-50 rounded-lg">
                            <h3 className="font-semibold text-green-800 mb-2">Quiz Complete!</h3>
                            <p className="text-green-700">
                              Your final score: <strong>{score} out of 10</strong>
                            </p>
                          </div>
                          <Button onClick={finishQuiz} className="bg-green-600 hover:bg-green-700 text-white px-8">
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
      <section className="bg-gradient-to-r from-green-400 to-green-600 text-white py-16">
        <div className="container mx-auto px-4">
          <Link
            href="/programs"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Programs
          </Link>

          <div className="flex flex-col items-center text-center">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6 text-white">Key Stage 2</h1>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-white/90">
              Building on foundation skills for ages 7-11. Developing deeper understanding across all subjects with
              increased independence and critical thinking.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Ages 7-11</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">11 Core Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Elementary Level</Badge>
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
                    <div className="p-2 rounded-lg bg-gradient-to-r from-green-400 to-green-600">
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
                    className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white hover:from-green-500 hover:to-green-700 group"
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
