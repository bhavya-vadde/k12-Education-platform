"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Play, Star, Clock, Users, ChevronLeft, ChevronRight, CheckCircle, XCircle } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"
import { useState } from "react"

const subjectMCQs = {
  English: [
    {
      question: "What letter comes after 'A'?",
      options: ["B", "C", "D", "E"],
      correct: 0,
      explanation: "The alphabet goes A, B, C, D... so B comes right after A.",
    },
    {
      question: "Which word rhymes with 'cat'?",
      options: ["dog", "hat", "sun", "car"],
      correct: 1,
      explanation: "Hat rhymes with cat because they both end with the same 'at' sound.",
    },
    {
      question: "How many letters are in the word 'dog'?",
      options: ["2", "3", "4", "5"],
      correct: 1,
      explanation: "The word 'dog' has 3 letters: d-o-g.",
    },
    {
      question: "What sound does 'B' make?",
      options: ["buh", "cuh", "duh", "fuh"],
      correct: 0,
      explanation: "The letter B makes the 'buh' sound, like in 'ball' or 'book'.",
    },
    {
      question: "Which is a vowel?",
      options: ["B", "C", "E", "F"],
      correct: 2,
      explanation: "E is a vowel. The vowels are A, E, I, O, U.",
    },
    {
      question: "What comes at the end of a sentence?",
      options: ["comma", "period", "question", "exclamation"],
      correct: 1,
      explanation: "A period (.) comes at the end of most sentences to show they are complete.",
    },
    {
      question: "Which word starts with 'S'?",
      options: ["cat", "dog", "sun", "hat"],
      correct: 2,
      explanation: "Sun starts with the letter S. You can hear the 's' sound at the beginning.",
    },
    {
      question: "How do you spell the number 'two'?",
      options: ["to", "too", "two", "tow"],
      correct: 2,
      explanation: "The number 2 is spelled 'two' - t-w-o.",
    },
    {
      question: "What do we call a baby cat?",
      options: ["puppy", "kitten", "calf", "chick"],
      correct: 1,
      explanation: "A baby cat is called a kitten. A puppy is a baby dog.",
    },
    {
      question: "Which letter is silent in 'knee'?",
      options: ["k", "n", "e", "none"],
      correct: 0,
      explanation: "The 'k' in 'knee' is silent. We don't say the 'k' sound when we say 'knee'.",
    },
  ],
  Math: [
    {
      question: "What is 2 + 3?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "When you add 2 + 3, you count 2, then count 3 more: 3, 4, 5. So 2 + 3 = 5.",
    },
    {
      question: "How many sides does a triangle have?",
      options: ["2", "3", "4", "5"],
      correct: 1,
      explanation: "A triangle has 3 sides. That's why it's called a 'tri-angle' - tri means three.",
    },
    {
      question: "What is 10 - 4?",
      options: ["5", "6", "7", "8"],
      correct: 1,
      explanation: "When you subtract 4 from 10, you count backwards 4 times: 9, 8, 7, 6. So 10 - 4 = 6.",
    },
    {
      question: "Which number comes after 7?",
      options: ["6", "8", "9", "10"],
      correct: 1,
      explanation: "Numbers go in order: 6, 7, 8, 9, 10. So 8 comes right after 7.",
    },
    {
      question: "How many fingers do you have on one hand?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "Count your fingers on one hand: thumb, pointer, middle, ring, pinky. That's 5 fingers!",
    },
    {
      question: "What is 1 + 1?",
      options: ["1", "2", "3", "4"],
      correct: 1,
      explanation: "If you have 1 thing and add 1 more thing, you have 2 things total. 1 + 1 = 2.",
    },
    {
      question: "Which is the biggest number?",
      options: ["5", "3", "8", "2"],
      correct: 2,
      explanation: "8 is the biggest number here. 8 is bigger than 5, 3, and 2.",
    },
    {
      question: "How many wheels does a bicycle have?",
      options: ["1", "2", "3", "4"],
      correct: 1,
      explanation: "A bicycle has 2 wheels - one in the front and one in the back.",
    },
    {
      question: "What shape is a ball?",
      options: ["square", "triangle", "circle", "rectangle"],
      correct: 2,
      explanation: "A ball is round like a circle. It has no corners or straight edges.",
    },
    {
      question: "What is 5 - 2?",
      options: ["2", "3", "4", "5"],
      correct: 1,
      explanation: "If you have 5 things and take away 2, you have 3 left. 5 - 2 = 3.",
    },
  ],
  Science: [
    {
      question: "What do plants need to grow?",
      options: ["water", "candy", "toys", "books"],
      correct: 0,
      explanation: "Plants need water to grow, along with sunlight and air. They don't eat candy like we do!",
    },
    {
      question: "How many legs does a spider have?",
      options: ["6", "8", "10", "12"],
      correct: 1,
      explanation: "All spiders have 8 legs. Insects have 6 legs, but spiders are different from insects.",
    },
    {
      question: "What color is the sun?",
      options: ["blue", "green", "yellow", "purple"],
      correct: 2,
      explanation: "The sun looks yellow to us. It gives us light and warmth every day.",
    },
    {
      question: "Where do fish live?",
      options: ["trees", "water", "sky", "ground"],
      correct: 1,
      explanation: "Fish live in water - in oceans, lakes, rivers, and ponds. They need water to breathe.",
    },
    {
      question: "What season comes after winter?",
      options: ["summer", "fall", "spring", "winter"],
      correct: 2,
      explanation: "Spring comes after winter. In spring, flowers bloom and it gets warmer.",
    },
    {
      question: "What do we use to see?",
      options: ["ears", "nose", "eyes", "mouth"],
      correct: 2,
      explanation: "We use our eyes to see. Our eyes help us look at the world around us.",
    },
    {
      question: "What sound does a cow make?",
      options: ["meow", "woof", "moo", "chirp"],
      correct: 2,
      explanation: "Cows say 'moo'. Cats say 'meow', dogs say 'woof', and birds say 'chirp'.",
    },
    {
      question: "What do bees make?",
      options: ["milk", "honey", "cheese", "bread"],
      correct: 1,
      explanation: "Bees make honey! They collect nectar from flowers and turn it into sweet honey.",
    },
    {
      question: "How many days are in a week?",
      options: ["5", "6", "7", "8"],
      correct: 2,
      explanation: "There are 7 days in a week: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
    },
    {
      question: "What do we breathe?",
      options: ["water", "food", "air", "dirt"],
      correct: 2,
      explanation: "We breathe air. Air has oxygen in it that our bodies need to stay alive.",
    },
  ],
  "Social Studies": [
    {
      question: "Who helps put out fires?",
      options: ["teacher", "firefighter", "cook", "driver"],
      correct: 1,
      explanation: "Firefighters help put out fires and keep people safe. They are community helpers.",
    },
    {
      question: "What do we call our country?",
      options: ["state", "city", "nation", "house"],
      correct: 2,
      explanation: "Our country is also called a nation. It's made up of many states and cities.",
    },
    {
      question: "Who delivers mail?",
      options: ["mailman", "teacher", "doctor", "chef"],
      correct: 0,
      explanation: "The mailman (or mail carrier) delivers letters and packages to our homes.",
    },
    {
      question: "What do we use to cross the street safely?",
      options: ["run", "crosswalk", "jump", "crawl"],
      correct: 1,
      explanation: "We use crosswalks to cross streets safely. We should always look both ways first!",
    },
    {
      question: "Who teaches students?",
      options: ["doctor", "teacher", "cook", "driver"],
      correct: 1,
      explanation: "Teachers help students learn new things at school. They are very important helpers.",
    },
    {
      question: "What building do we live in?",
      options: ["school", "store", "home", "park"],
      correct: 2,
      explanation: "We live in our home. It could be a house, apartment, or other type of building.",
    },
    {
      question: "Who helps sick people?",
      options: ["teacher", "doctor", "cook", "driver"],
      correct: 1,
      explanation: "Doctors help sick people feel better. They know about medicine and how our bodies work.",
    },
    {
      question: "What do we call the leader of our country?",
      options: ["teacher", "president", "cook", "driver"],
      correct: 1,
      explanation: "The president is the leader of our country. They make important decisions for everyone.",
    },
    {
      question: "Where do we go to learn?",
      options: ["store", "school", "park", "restaurant"],
      correct: 1,
      explanation: "We go to school to learn. Schools have classrooms, teachers, and lots of books!",
    },
    {
      question: "What do police officers do?",
      options: ["cook food", "keep us safe", "teach", "fix cars"],
      correct: 1,
      explanation: "Police officers help keep us safe. They make sure people follow the rules and laws.",
    },
  ],
  Art: [
    {
      question: "What are the primary colors?",
      options: ["red, blue, yellow", "green, purple, orange", "black, white, gray", "pink, brown, tan"],
      correct: 0,
      explanation: "Red, blue, and yellow are primary colors. You can mix them to make other colors!",
    },
    {
      question: "What do you use to paint?",
      options: ["fork", "brush", "spoon", "knife"],
      correct: 1,
      explanation: "We use a paintbrush to paint. The brush holds the paint and helps us put it on paper.",
    },
    {
      question: "What color do you get when you mix red and yellow?",
      options: ["purple", "green", "orange", "blue"],
      correct: 2,
      explanation: "When you mix red and yellow paint together, you get orange!",
    },
    {
      question: "What do we call a picture of a person?",
      options: ["landscape", "portrait", "still life", "abstract"],
      correct: 1,
      explanation: "A portrait is a picture of a person. It usually shows their face and sometimes their body.",
    },
    {
      question: "What tool do we use to draw?",
      options: ["hammer", "pencil", "scissors", "ruler"],
      correct: 1,
      explanation: "We use a pencil to draw. Pencils make marks on paper that we can erase if needed.",
    },
    {
      question: "What color do you get when you mix blue and yellow?",
      options: ["purple", "orange", "green", "red"],
      correct: 2,
      explanation: "When you mix blue and yellow paint together, you get green!",
    },
    {
      question: "What do we call art made from clay?",
      options: ["painting", "drawing", "sculpture", "collage"],
      correct: 2,
      explanation: "Art made from clay is called sculpture. You can shape clay into bowls, animals, or people.",
    },
    {
      question: "What do we use to cut paper?",
      options: ["scissors", "spoon", "brush", "pencil"],
      correct: 0,
      explanation: "We use scissors to cut paper. Always be careful and ask an adult for help!",
    },
    {
      question: "What color do you get when you mix red and blue?",
      options: ["green", "orange", "purple", "yellow"],
      correct: 2,
      explanation: "When you mix red and blue paint together, you get purple!",
    },
    {
      question: "What do we call a picture of nature?",
      options: ["portrait", "landscape", "still life", "abstract"],
      correct: 1,
      explanation: "A landscape is a picture of nature - like mountains, trees, rivers, or fields.",
    },
  ],
  Music: [
    {
      question: "How many strings does a guitar have?",
      options: ["4", "5", "6", "7"],
      correct: 2,
      explanation: "A guitar has 6 strings. Each string makes a different sound when you play it.",
    },
    {
      question: "What do we use to play the piano?",
      options: ["feet", "fingers", "elbows", "nose"],
      correct: 1,
      explanation: "We use our fingers to press the keys on a piano. Each key makes a different note.",
    },
    {
      question: "What is the loudest instrument?",
      options: ["flute", "violin", "drums", "triangle"],
      correct: 2,
      explanation: "Drums are usually the loudest instrument. They make big, booming sounds!",
    },
    {
      question: "What do we call a group of singers?",
      options: ["band", "choir", "orchestra", "solo"],
      correct: 1,
      explanation: "A choir is a group of people who sing together. They make beautiful music with their voices.",
    },
    {
      question: "How many keys are on a piano?",
      options: ["66", "77", "88", "99"],
      correct: 2,
      explanation: "A full-size piano has 88 keys - both black and white keys together.",
    },
    {
      question: "What instrument do you blow into?",
      options: ["guitar", "piano", "drums", "flute"],
      correct: 3,
      explanation: "You blow into a flute to make music. The air makes the flute vibrate and create sound.",
    },
    {
      question: "What do we call the speed of music?",
      options: ["tempo", "pitch", "volume", "rhythm"],
      correct: 0,
      explanation: "Tempo is how fast or slow music goes. Fast tempo makes you want to dance!",
    },
    {
      question: "What instrument has strings and a bow?",
      options: ["piano", "drums", "violin", "flute"],
      correct: 2,
      explanation: "A violin has strings and you use a bow to play it. The bow rubs the strings to make sound.",
    },
    {
      question: "What do we call very soft music?",
      options: ["forte", "piano", "allegro", "andante"],
      correct: 1,
      explanation: "Piano means soft in music. Forte means loud. These are Italian words musicians use.",
    },
    {
      question: "How many beats are in a measure of 4/4 time?",
      options: ["2", "3", "4", "5"],
      correct: 2,
      explanation: "In 4/4 time, there are 4 beats in each measure. You can count: 1, 2, 3, 4.",
    },
  ],
  "Physical Education": [
    {
      question: "How many players are on a basketball team?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "A basketball team has 5 players on the court at one time for each team.",
    },
    {
      question: "What do you kick in soccer?",
      options: ["basketball", "football", "soccer ball", "tennis ball"],
      correct: 2,
      explanation: "In soccer, you kick a soccer ball. You can't use your hands except if you're the goalie!",
    },
    {
      question: "How many bases are in baseball?",
      options: ["3", "4", "5", "6"],
      correct: 1,
      explanation: "Baseball has 4 bases: first base, second base, third base, and home plate.",
    },
    {
      question: "What do you use to hit a baseball?",
      options: ["racket", "bat", "stick", "club"],
      correct: 1,
      explanation: "You use a bat to hit a baseball. Baseball bats are made of wood or metal.",
    },
    {
      question: "How many points is a touchdown worth?",
      options: ["3", "6", "7", "10"],
      correct: 1,
      explanation:
        "A touchdown is worth 6 points. You can get 1 more point by kicking the ball through the goal posts.",
    },
    {
      question: "What sport uses a net and a ball you can't let touch the ground?",
      options: ["basketball", "soccer", "volleyball", "tennis"],
      correct: 2,
      explanation: "In volleyball, you hit the ball over a net and try not to let it touch the ground on your side.",
    },
    {
      question: "How many holes are on a golf course?",
      options: ["9", "12", "15", "18"],
      correct: 3,
      explanation: "A full golf course has 18 holes. Golfers try to hit the ball into each hole with the fewest hits.",
    },
    {
      question: "What do you wear on your feet when running?",
      options: ["sandals", "sneakers", "boots", "slippers"],
      correct: 1,
      explanation: "Sneakers are the best shoes for running. They protect your feet and help you run safely.",
    },
    {
      question: "How many innings are in a baseball game?",
      options: ["7", "8", "9", "10"],
      correct: 2,
      explanation: "A baseball game has 9 innings. Each team gets to bat and play defense in each inning.",
    },
    {
      question: "What do you use to play tennis?",
      options: ["bat", "stick", "racket", "club"],
      correct: 2,
      explanation: "You use a tennis racket to hit the tennis ball. The racket has strings that help hit the ball.",
    },
  ],
  "Computer Basics": [
    {
      question: "What do you use to click on things on a computer?",
      options: ["keyboard", "mouse", "monitor", "speaker"],
      correct: 1,
      explanation: "You use a computer mouse to click on things. It has buttons you press to select items.",
    },
    {
      question: "What do you use to type on a computer?",
      options: ["mouse", "keyboard", "monitor", "speaker"],
      correct: 1,
      explanation: "You use a keyboard to type letters and numbers on a computer. Each key makes a different letter.",
    },
    {
      question: "What shows you pictures and words on a computer?",
      options: ["keyboard", "mouse", "monitor", "speaker"],
      correct: 2,
      explanation: "The monitor (or screen) shows you pictures and words. It's like a TV for your computer.",
    },
    {
      question: "What do you press to make a space between words?",
      options: ["enter", "shift", "spacebar", "delete"],
      correct: 2,
      explanation: "You press the spacebar to make spaces between words when you type.",
    },
    {
      question: "What do you press to make capital letters?",
      options: ["spacebar", "shift", "enter", "delete"],
      correct: 1,
      explanation: "You hold down the shift key while pressing a letter to make it a capital letter.",
    },
    {
      question: "What do you press to go to the next line?",
      options: ["spacebar", "shift", "enter", "delete"],
      correct: 2,
      explanation: "You press the enter key to go to the next line when you're typing.",
    },
    {
      question: "What do you press to erase letters?",
      options: ["spacebar", "shift", "enter", "delete"],
      correct: 3,
      explanation: "You press the delete key (or backspace) to erase letters you've typed.",
    },
    {
      question: "What do you call programs on a computer?",
      options: ["hardware", "software", "mouse", "keyboard"],
      correct: 1,
      explanation:
        "Programs on a computer are called software. Games, drawing programs, and word processors are all software.",
    },
    {
      question: "What do you call the brain of the computer?",
      options: ["monitor", "keyboard", "CPU", "mouse"],
      correct: 2,
      explanation: "The CPU is like the brain of the computer. It thinks and processes all the information.",
    },
    {
      question: "What do you use to hear sounds from a computer?",
      options: ["monitor", "keyboard", "mouse", "speakers"],
      correct: 3,
      explanation: "Speakers let you hear sounds from the computer - like music, videos, or game sounds.",
    },
  ],
}

const subjects = [
  {
    name: "English",
    description: "Reading, writing, phonics, and vocabulary building",
    lessons: 45,
    duration: "30 min",
    difficulty: "Beginner",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Math",
    description: "Numbers, counting, basic addition and subtraction",
    lessons: 40,
    duration: "25 min",
    difficulty: "Beginner",
    icon: Star,
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Science",
    description: "Nature exploration, simple experiments, and observations",
    lessons: 30,
    duration: "35 min",
    difficulty: "Beginner",
    icon: Play,
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Social Studies",
    description: "Community helpers, family, and basic geography",
    lessons: 25,
    duration: "30 min",
    difficulty: "Beginner",
    icon: Users,
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Art",
    description: "Creative expression through drawing, painting, and crafts",
    lessons: 20,
    duration: "40 min",
    difficulty: "Beginner",
    icon: Star,
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Music",
    description: "Songs, rhythm, and basic musical concepts",
    lessons: 18,
    duration: "30 min",
    difficulty: "Beginner",
    icon: Play,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Physical Education",
    description: "Movement, coordination, and healthy habits",
    lessons: 15,
    duration: "45 min",
    difficulty: "Beginner",
    icon: Users,
    color: "bg-red-100 text-red-700",
  },
  {
    name: "Computer Basics",
    description: "Introduction to technology and digital literacy",
    lessons: 12,
    duration: "20 min",
    difficulty: "Beginner",
    icon: BookOpen,
    color: "bg-teal-100 text-teal-700",
  },
]

export default function Grade12Page() {
  const [learningSubject, setLearningSubject] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [completedQuestions, setCompletedQuestions] = useState(0)

  const startLearning = (subjectName: string) => {
    setLearningSubject(subjectName)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setCompletedQuestions(0)
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const submitAnswer = () => {
    if (selectedAnswer !== null) {
      const questions = subjectMCQs[learningSubject as keyof typeof subjectMCQs]
      const isCorrect = selectedAnswer === questions[currentQuestion].correct

      if (isCorrect) {
        setScore(score + 1)
      }

      setShowExplanation(true)
    }
  }

  const nextQuestion = () => {
    const questions = subjectMCQs[learningSubject as keyof typeof subjectMCQs]
    setCompletedQuestions(completedQuestions + 1)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      // Quiz completed
      setLearningSubject(null)
    }
  }

  const exitLearning = () => {
    setLearningSubject(null)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setCompletedQuestions(0)
  }

  if (learningSubject) {
    const questions = subjectMCQs[learningSubject as keyof typeof subjectMCQs]
    const currentQ = questions[currentQuestion]
    const isLastQuestion = currentQuestion === questions.length - 1

    return (
      <div className="min-h-screen bg-background">
        <Navigation />

        <div className="container mx-auto py-8 max-w-4xl">
          <div className="mb-6">
            <Button variant="outline" onClick={exitLearning} className="mb-6 bg-white border-gray-300 hover:bg-gray-50">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Subjects
            </Button>

            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{learningSubject} Learning</h1>
              <div className="text-sm text-gray-500 font-medium">
                Question {currentQuestion + 1} of {questions.length}
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <Card className="mb-6 border-gray-200 shadow-sm">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-8">{currentQ.question}</h2>

              <div className="space-y-4 mb-8">
                {currentQ.options.map((option, index) => {
                  let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 font-medium "

                  if (showExplanation) {
                    if (index === currentQ.correct) {
                      buttonClass += "bg-green-50 border-green-200 text-green-800"
                    } else if (index === selectedAnswer && index !== currentQ.correct) {
                      buttonClass += "bg-red-50 border-red-200 text-red-800"
                    } else {
                      buttonClass += "bg-gray-50 border-gray-200 text-gray-600"
                    }
                  } else {
                    if (selectedAnswer === index) {
                      buttonClass += "bg-green-50 border-green-300 text-green-800"
                    } else {
                      buttonClass += "bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-gray-700"
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => !showExplanation && handleAnswerSelect(index)}
                      disabled={showExplanation}
                      className={buttonClass}
                    >
                      <div className="flex items-center">
                        {showExplanation && index === currentQ.correct && (
                          <CheckCircle className="mr-3 h-5 w-5 text-green-600" />
                        )}
                        {showExplanation && index === selectedAnswer && index !== currentQ.correct && (
                          <XCircle className="mr-3 h-5 w-5 text-red-600" />
                        )}
                        <span className="font-semibold mr-3 text-gray-700">{String.fromCharCode(65 + index)}.</span>
                        <span>{option}</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {selectedAnswer !== null && !showExplanation && (
                <div className="flex justify-center">
                  <Button
                    onClick={submitAnswer}
                    className="bg-green-500 hover:bg-green-600 text-white px-8 py-2 font-medium"
                  >
                    Submit Answer
                  </Button>
                </div>
              )}

              {showExplanation && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">Explanation:</h4>
                  <p className="text-blue-700">{currentQ.explanation}</p>
                </div>
              )}

              {showExplanation && (
                <div className="mt-6 flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    Score: {score} / {completedQuestions + 1}
                  </div>
                  <Button onClick={nextQuestion} className="bg-green-500 hover:bg-green-600 text-white">
                    {isLastQuestion ? "Finish" : "Next Question"}
                    {!isLastQuestion && <ChevronRight className="ml-2 h-4 w-4" />}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-400 to-blue-600 text-white py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">Grades 1-2</h1>
            <p className="text-xl mb-2 opacity-90">Ages 6-8</p>
            <p className="text-lg opacity-80 mb-6">
              Basic literacy and numeracy development through engaging, play-based learning activities designed for
              young learners.
            </p>
            <div className="flex items-center gap-4">
              <Badge className="bg-white/20 text-white border-white/30">8 Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30">205 Total Lessons</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-16">
        <div className="container mx-auto flex flex-col items-center text-centers">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold mb-4">Subject Areas</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our comprehensive curriculum designed specifically for Grades 1-2 students with age-appropriate
              content and interactive activities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg ${subject.color}`}>
                      <subject.icon className="h-5 w-5" />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {subject.lessons} lessons
                    </Badge>
                  </div>
                  <CardTitle className="font-poppins text-lg">{subject.name}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <CardDescription className="text-sm">{subject.description}</CardDescription>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {subject.duration}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {subject.difficulty}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <Button
                      className="w-full bg-gradient-to-r from-blue-400 to-blue-600 text-white hover:opacity-90"
                      onClick={() => startLearning(subject.name)}
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Start Learning
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Back to Programs */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="text-center">
            <Link href="/programs">
              <Button variant="outline" size="lg">
                ← Back to All Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
