"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Play,
  Star,
  Clock,
  Users,
  Laptop,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
} from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"
import { useState } from "react"

const subjectMCQs = {
  English: [
    {
      question: "What is a noun?",
      options: ["A describing word", "A person, place, or thing", "An action word", "A connecting word"],
      correct: 1,
      explanation:
        "A noun is a word that names a person, place, or thing. Examples include 'dog', 'school', and 'happiness'.",
    },
    {
      question: "Which sentence uses correct punctuation?",
      options: [
        "I like apples bananas and oranges.",
        "I like apples, bananas, and oranges.",
        "I like apples bananas, and oranges.",
        "I like, apples bananas and oranges.",
      ],
      correct: 1,
      explanation: "When listing three or more items, use commas to separate them. This is called the Oxford comma.",
    },
    {
      question: "What is the past tense of 'run'?",
      options: ["runned", "ran", "running", "runs"],
      correct: 1,
      explanation: "'Ran' is the correct past tense of 'run'. Some verbs have irregular past tense forms.",
    },
    {
      question: "Which word is a synonym for 'happy'?",
      options: ["sad", "angry", "joyful", "tired"],
      correct: 2,
      explanation: "A synonym is a word that means the same or nearly the same as another word. 'Joyful' means happy.",
    },
    {
      question: "What is an adjective?",
      options: [
        "A word that describes a noun",
        "A word that shows action",
        "A word that connects sentences",
        "A word that replaces a noun",
      ],
      correct: 0,
      explanation:
        "An adjective is a word that describes or modifies a noun. Examples include 'big', 'red', and 'beautiful'.",
    },
    {
      question: "Which sentence is a question?",
      options: ["I am going to school.", "Go to school now.", "Are you going to school?", "What a beautiful school!"],
      correct: 2,
      explanation:
        "A question asks for information and ends with a question mark (?). It often starts with words like 'who', 'what', 'where', 'when', 'why', or 'how'.",
    },
    {
      question: "What is the plural of 'child'?",
      options: ["childs", "childes", "children", "child's"],
      correct: 2,
      explanation: "'Children' is the correct plural form of 'child'. Some nouns have irregular plural forms.",
    },
    {
      question: "Which word is a verb?",
      options: ["beautiful", "quickly", "jump", "happiness"],
      correct: 2,
      explanation: "A verb is an action word that tells what someone or something does. 'Jump' shows action.",
    },
    {
      question: "What should you do at the beginning of a sentence?",
      options: ["Use a period", "Use a comma", "Use a capital letter", "Use an exclamation mark"],
      correct: 2,
      explanation: "Every sentence should begin with a capital letter. This is a basic rule of capitalization.",
    },
    {
      question: "Which word rhymes with 'cat'?",
      options: ["dog", "hat", "car", "cup"],
      correct: 1,
      explanation: "Words that rhyme have the same ending sound. 'Cat' and 'hat' both end with the '-at' sound.",
    },
  ],
  Math: [
    {
      question: "What is 7 × 8?",
      options: ["54", "56", "58", "64"],
      correct: 1,
      explanation: "7 × 8 = 56. You can think of this as adding 7 eight times: 7+7+7+7+7+7+7+7 = 56.",
    },
    {
      question: "What is 1/2 + 1/4?",
      options: ["2/6", "3/4", "1/6", "2/4"],
      correct: 1,
      explanation: "To add fractions, you need a common denominator. 1/2 = 2/4, so 2/4 + 1/4 = 3/4.",
    },
    {
      question: "Which number is even?",
      options: ["13", "17", "24", "31"],
      correct: 2,
      explanation: "Even numbers can be divided by 2 with no remainder. 24 ÷ 2 = 12, so 24 is even.",
    },
    {
      question: "What is the area of a rectangle that is 5 units long and 3 units wide?",
      options: ["8 square units", "15 square units", "16 square units", "10 square units"],
      correct: 1,
      explanation: "Area of a rectangle = length × width. So 5 × 3 = 15 square units.",
    },
    {
      question: "What is 100 - 47?",
      options: ["53", "57", "43", "63"],
      correct: 0,
      explanation: "100 - 47 = 53. You can think of this as 100 - 40 - 7 = 60 - 7 = 53.",
    },
    {
      question: "Which fraction is equivalent to 2/4?",
      options: ["1/2", "3/6", "4/8", "All of the above"],
      correct: 3,
      explanation: "All these fractions equal 1/2 when simplified. 2/4 = 1/2, 3/6 = 1/2, and 4/8 = 1/2.",
    },
    {
      question: "What is the perimeter of a square with sides of 6 units?",
      options: ["12 units", "18 units", "24 units", "36 units"],
      correct: 2,
      explanation: "Perimeter is the distance around a shape. A square has 4 equal sides, so 6 + 6 + 6 + 6 = 24 units.",
    },
    {
      question: "What is 144 ÷ 12?",
      options: ["11", "12", "13", "14"],
      correct: 1,
      explanation: "144 ÷ 12 = 12. You can think of this as 'how many 12s are in 144?' The answer is 12.",
    },
    {
      question: "Which number comes next in the pattern: 5, 10, 15, 20, ___?",
      options: ["22", "24", "25", "30"],
      correct: 2,
      explanation: "This pattern increases by 5 each time. 5, 10 (+5), 15 (+5), 20 (+5), so the next number is 25.",
    },
    {
      question: "What is 3/5 of 20?",
      options: ["10", "12", "15", "18"],
      correct: 1,
      explanation: "To find 3/5 of 20, multiply: (3/5) × 20 = (3 × 20) ÷ 5 = 60 ÷ 5 = 12.",
    },
  ],
  Science: [
    {
      question: "What do plants need to make their own food?",
      options: ["Sunlight, water, and carbon dioxide", "Only water", "Only sunlight", "Soil and rocks"],
      correct: 0,
      explanation:
        "Plants use photosynthesis to make food, which requires sunlight, water, and carbon dioxide from the air.",
    },
    {
      question: "Which of these is a mammal?",
      options: ["Eagle", "Shark", "Dolphin", "Lizard"],
      correct: 2,
      explanation: "Mammals are warm-blooded animals that feed milk to their babies. Dolphins are marine mammals.",
    },
    {
      question: "What happens to water when it freezes?",
      options: ["It becomes gas", "It becomes solid", "It disappears", "It becomes warmer"],
      correct: 1,
      explanation: "When water freezes at 32°F (0°C), it changes from liquid to solid state, forming ice.",
    },
    {
      question: "Which planet is closest to the Sun?",
      options: ["Venus", "Earth", "Mercury", "Mars"],
      correct: 2,
      explanation: "Mercury is the closest planet to the Sun in our solar system, followed by Venus, then Earth.",
    },
    {
      question: "What is the main source of energy for Earth?",
      options: ["The Moon", "The Sun", "Wind", "Water"],
      correct: 1,
      explanation: "The Sun provides energy for almost all life on Earth through light and heat.",
    },
    {
      question: "Which part of a plant absorbs water from the soil?",
      options: ["Leaves", "Stem", "Roots", "Flowers"],
      correct: 2,
      explanation: "Roots grow underground and absorb water and nutrients from the soil to feed the plant.",
    },
    {
      question: "What are the three states of matter?",
      options: ["Hot, cold, warm", "Solid, liquid, gas", "Big, medium, small", "Hard, soft, rough"],
      correct: 1,
      explanation: "Matter exists in three main states: solid (like ice), liquid (like water), and gas (like steam).",
    },
    {
      question: "Which animal is a herbivore?",
      options: ["Lion", "Rabbit", "Shark", "Eagle"],
      correct: 1,
      explanation: "Herbivores eat only plants. Rabbits eat grass, vegetables, and other plant materials.",
    },
    {
      question: "What causes day and night on Earth?",
      options: ["The Moon moving", "Earth spinning on its axis", "The Sun moving", "Clouds blocking sunlight"],
      correct: 1,
      explanation:
        "Earth rotates (spins) on its axis once every 24 hours, causing day and night as different parts face the Sun.",
    },
    {
      question: "Which of these is a renewable resource?",
      options: ["Coal", "Oil", "Solar energy", "Natural gas"],
      correct: 2,
      explanation:
        "Solar energy is renewable because the Sun will continue to shine for billions of years, unlike fossil fuels which can run out.",
    },
  ],
  "Social Studies": [
    {
      question: "What are the three branches of government?",
      options: [
        "Local, state, federal",
        "Executive, legislative, judicial",
        "President, Congress, people",
        "Army, navy, air force",
      ],
      correct: 1,
      explanation:
        "The three branches are executive (President), legislative (Congress), and judicial (courts). This separation helps balance power.",
    },
    {
      question: "Which continent is the largest?",
      options: ["North America", "Africa", "Asia", "Europe"],
      correct: 2,
      explanation:
        "Asia is the largest continent by both area and population, covering about 30% of Earth's land area.",
    },
    {
      question: "What is a democracy?",
      options: ["Rule by one person", "Rule by the people", "Rule by the military", "Rule by the wealthy"],
      correct: 1,
      explanation:
        "Democracy means 'rule by the people.' Citizens vote to choose their leaders and make decisions about laws.",
    },
    {
      question: "Which ocean is the largest?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      correct: 3,
      explanation: "The Pacific Ocean is the largest ocean, covering about one-third of Earth's surface.",
    },
    {
      question: "What is the capital of the United States?",
      options: ["New York City", "Los Angeles", "Washington, D.C.", "Chicago"],
      correct: 2,
      explanation: "Washington, D.C. is the capital of the United States, where the federal government is located.",
    },
    {
      question: "Which Native American tribe is known for building pueblos?",
      options: ["Cherokee", "Sioux", "Pueblo", "Iroquois"],
      correct: 2,
      explanation: "The Pueblo people built adobe houses called pueblos in the southwestern United States.",
    },
    {
      question: "What is an immigrant?",
      options: [
        "Someone born in a country",
        "Someone who moves to a new country",
        "Someone who travels",
        "Someone who works",
      ],
      correct: 1,
      explanation: "An immigrant is a person who moves from one country to another country to live permanently.",
    },
    {
      question: "Which war was fought between the North and South in America?",
      options: ["Revolutionary War", "World War I", "Civil War", "World War II"],
      correct: 2,
      explanation:
        "The Civil War (1861-1865) was fought between the Northern and Southern states over slavery and states' rights.",
    },
    {
      question: "What is a map legend?",
      options: ["A story about maps", "A key that explains map symbols", "The title of a map", "The border of a map"],
      correct: 1,
      explanation: "A map legend (or key) explains what the symbols, colors, and lines on a map represent.",
    },
    {
      question: "Which explorer is credited with 'discovering' America?",
      options: ["Marco Polo", "Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan"],
      correct: 1,
      explanation:
        "Christopher Columbus is often credited with 'discovering' America in 1492, though indigenous peoples lived there first.",
    },
  ],
  Art: [
    {
      question: "What are warm colors?",
      options: ["Red, orange, yellow", "Blue, green, purple", "Black, white, gray", "Pink, brown, tan"],
      correct: 0,
      explanation: "Warm colors are red, orange, and yellow. They remind us of fire, sun, and warmth.",
    },
    {
      question: "What is a self-portrait?",
      options: [
        "A picture of someone else",
        "A picture you take of yourself",
        "A picture of a landscape",
        "A picture of animals",
      ],
      correct: 1,
      explanation: "A self-portrait is an artwork where the artist creates an image of themselves.",
    },
    {
      question: "Which artist painted the Mona Lisa?",
      options: ["Pablo Picasso", "Vincent van Gogh", "Leonardo da Vinci", "Claude Monet"],
      correct: 2,
      explanation: "Leonardo da Vinci painted the famous Mona Lisa during the Renaissance period in Italy.",
    },
    {
      question: "What is symmetry in art?",
      options: ["Using only one color", "When both sides match", "Drawing very small", "Using only straight lines"],
      correct: 1,
      explanation: "Symmetry means both sides of an artwork are the same or very similar, like a mirror image.",
    },
    {
      question: "What are cool colors?",
      options: ["Red, orange, yellow", "Blue, green, purple", "Black, white, gray", "Pink, brown, tan"],
      correct: 1,
      explanation: "Cool colors are blue, green, and purple. They remind us of water, sky, and coolness.",
    },
    {
      question: "What is a still life painting?",
      options: [
        "A painting of moving objects",
        "A painting of objects that don't move",
        "A painting of people",
        "A painting of landscapes",
      ],
      correct: 1,
      explanation: "A still life is a painting or drawing of objects that don't move, like fruit, flowers, or books.",
    },
    {
      question: "What tool is used to blend colors in drawing?",
      options: ["Eraser", "Ruler", "Blending stump", "Scissors"],
      correct: 2,
      explanation:
        "A blending stump (or tortillon) is used to blend and smudge pencil or charcoal to create smooth transitions.",
    },
    {
      question: "What is texture in art?",
      options: [
        "The color of something",
        "How something feels or looks like it feels",
        "The size of something",
        "The shape of something",
      ],
      correct: 1,
      explanation:
        "Texture refers to how something feels to touch, or how it looks like it would feel - rough, smooth, bumpy, etc.",
    },
    {
      question: "Which art movement is Vincent van Gogh famous for?",
      options: ["Realism", "Impressionism", "Post-Impressionism", "Abstract"],
      correct: 2,
      explanation:
        "Vincent van Gogh was a Post-Impressionist painter known for his bold colors and expressive brushstrokes.",
    },
    {
      question: "What is the color wheel?",
      options: [
        "A wheel that spins",
        "A tool that shows color relationships",
        "A type of paint",
        "A drawing technique",
      ],
      correct: 1,
      explanation:
        "The color wheel is a circular diagram that shows the relationships between colors and helps artists choose color combinations.",
    },
  ],
  Music: [
    {
      question: "How many lines are in a musical staff?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "A musical staff has 5 lines and 4 spaces where notes are placed to show pitch.",
    },
    {
      question: "What does 'forte' mean in music?",
      options: ["Soft", "Loud", "Fast", "Slow"],
      correct: 1,
      explanation: "Forte (f) is an Italian word meaning loud or strong in music dynamics.",
    },
    {
      question: "Which instrument family does the violin belong to?",
      options: ["Brass", "Woodwind", "Percussion", "String"],
      correct: 3,
      explanation: "The violin belongs to the string family because it has strings that vibrate to make sound.",
    },
    {
      question: "What is a scale in music?",
      options: ["How loud music is", "A series of musical notes", "A type of instrument", "A music book"],
      correct: 1,
      explanation: "A scale is a series of musical notes arranged in order from low to high (or high to low).",
    },
    {
      question: "How many beats does a whole note get in 4/4 time?",
      options: ["1", "2", "3", "4"],
      correct: 3,
      explanation: "In 4/4 time, a whole note gets 4 beats - it lasts for an entire measure.",
    },
    {
      question: "What is rhythm in music?",
      options: [
        "How high or low sounds are",
        "The pattern of beats in time",
        "How loud or soft music is",
        "The words in a song",
      ],
      correct: 1,
      explanation: "Rhythm is the pattern of beats and timing in music - it's what makes you want to clap or dance.",
    },
    {
      question: "Which clef is used for higher-pitched instruments?",
      options: ["Bass clef", "Treble clef", "Alto clef", "Tenor clef"],
      correct: 1,
      explanation:
        "The treble clef is used for higher-pitched instruments and voices, like violin, flute, and soprano voices.",
    },
    {
      question: "What is a chord?",
      options: [
        "One note played alone",
        "Three or more notes played together",
        "A type of instrument",
        "A music teacher",
      ],
      correct: 1,
      explanation: "A chord is three or more different notes played at the same time to create harmony.",
    },
    {
      question: "Which instrument is the largest in the string family?",
      options: ["Violin", "Viola", "Cello", "Double bass"],
      correct: 3,
      explanation:
        "The double bass (or upright bass) is the largest instrument in the string family and plays the lowest notes.",
    },
    {
      question: "What does 'piano' mean in music?",
      options: ["The instrument", "Loud", "Soft", "Fast"],
      correct: 2,
      explanation:
        "Piano (p) is an Italian word meaning soft or quiet in music dynamics. The instrument is called piano because it can play both soft and loud.",
    },
  ],
  "Physical Education": [
    {
      question: "How many players are on a soccer team on the field at one time?",
      options: ["9", "10", "11", "12"],
      correct: 2,
      explanation: "A soccer team has 11 players on the field at one time, including the goalkeeper.",
    },
    {
      question: "What is the maximum score possible in bowling?",
      options: ["200", "250", "300", "350"],
      correct: 2,
      explanation: "A perfect game in bowling is 300 points, achieved by getting 12 strikes in a row.",
    },
    {
      question: "How many periods are in a hockey game?",
      options: ["2", "3", "4", "5"],
      correct: 1,
      explanation: "A hockey game has 3 periods, each lasting 20 minutes of playing time.",
    },
    {
      question: "What is the term for zero points in tennis?",
      options: ["Nothing", "Zero", "Love", "Blank"],
      correct: 2,
      explanation: "In tennis, zero points is called 'love.' The scoring goes love, 15, 30, 40, game.",
    },
    {
      question: "How many strikes do you need for a perfect game in bowling?",
      options: ["10", "11", "12", "13"],
      correct: 2,
      explanation:
        "You need 12 strikes in a row for a perfect game - one in each of the 10 frames, plus 2 bonus strikes in the 10th frame.",
    },
    {
      question: "What is the most important thing to do before exercising?",
      options: ["Eat a big meal", "Warm up", "Drink lots of water", "Take a nap"],
      correct: 1,
      explanation: "Warming up prepares your muscles and joints for exercise and helps prevent injuries.",
    },
    {
      question: "How many points is a free throw worth in basketball?",
      options: ["1", "2", "3", "4"],
      correct: 0,
      explanation: "A free throw is worth 1 point. Players get free throws when they're fouled while shooting.",
    },
    {
      question: "What does 'aerobic' exercise mean?",
      options: ["Exercise in the air", "Exercise with oxygen", "Exercise without equipment", "Exercise alone"],
      correct: 1,
      explanation:
        "Aerobic exercise means 'with oxygen' - it's exercise that gets your heart pumping and helps you breathe harder.",
    },
    {
      question: "How many bases must you touch to score a run in baseball?",
      options: ["3", "4", "5", "6"],
      correct: 1,
      explanation: "You must touch all 4 bases (first, second, third, and home plate) to score a run in baseball.",
    },
    {
      question: "What is flexibility?",
      options: ["How strong you are", "How fast you can run", "How far you can stretch", "How long you can exercise"],
      correct: 2,
      explanation:
        "Flexibility is your ability to move your joints through their full range of motion - how far you can stretch.",
    },
  ],
  Technology: [
    {
      question: "What does 'WWW' stand for?",
      options: ["World Wide Web", "World Wide Window", "World Wide Wire", "World Wide Work"],
      correct: 0,
      explanation: "WWW stands for World Wide Web, which is the system of websites and web pages on the internet.",
    },
    {
      question: "What is a computer virus?",
      options: ["A sick computer", "Harmful software", "A computer game", "A type of hardware"],
      correct: 1,
      explanation:
        "A computer virus is harmful software that can damage files, steal information, or make computers work poorly.",
    },
    {
      question: "What does 'save' mean when working on a computer?",
      options: ["Turn off the computer", "Store your work", "Delete your work", "Print your work"],
      correct: 1,
      explanation:
        "Saving means storing your work on the computer so you don't lose it when you close the program or turn off the computer.",
    },
    {
      question: "What is the internet?",
      options: ["A single computer", "A network of connected computers", "A type of software", "A computer game"],
      correct: 1,
      explanation:
        "The internet is a global network of connected computers that can share information with each other.",
    },
    {
      question: "What is an email?",
      options: ["Electronic mail", "Emergency mail", "Express mail", "Extra mail"],
      correct: 0,
      explanation: "Email stands for electronic mail - it's a way to send messages and files through the internet.",
    },
    {
      question: "What should you never share online?",
      options: ["Your favorite color", "Your personal information", "Your favorite food", "Your favorite movie"],
      correct: 1,
      explanation:
        "You should never share personal information like your full name, address, phone number, or passwords online with strangers.",
    },
    {
      question: "What is a password?",
      options: ["A secret word to access accounts", "A type of computer", "A computer program", "A website"],
      correct: 0,
      explanation: "A password is a secret word or phrase that protects your accounts and keeps your information safe.",
    },
    {
      question: "What does 'download' mean?",
      options: ["Delete a file", "Copy a file to your computer", "Send a file to someone", "Print a file"],
      correct: 1,
      explanation: "Download means to copy a file from the internet or another computer to your own computer.",
    },
    {
      question: "What is a search engine?",
      options: ["A car engine", "A tool to find information online", "A computer part", "A type of software"],
      correct: 1,
      explanation:
        "A search engine is a tool (like Google) that helps you find information on the internet by searching websites.",
    },
    {
      question: "What does 'digital citizenship' mean?",
      options: ["Living in a digital city", "Being responsible online", "Owning a computer", "Working with computers"],
      correct: 1,
      explanation:
        "Digital citizenship means being responsible, safe, and respectful when using technology and the internet.",
    },
  ],
}

const subjects = [
  {
    name: "English",
    description: "Advanced reading comprehension, creative writing, and grammar",
    lessons: 55,
    duration: "35 min",
    difficulty: "Elementary",
    icon: BookOpen,
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Math",
    description: "Multiplication, division, fractions, and problem solving",
    lessons: 50,
    duration: "40 min",
    difficulty: "Elementary",
    icon: Star,
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Science",
    description: "Life science, earth science, and scientific method",
    lessons: 40,
    duration: "45 min",
    difficulty: "Elementary",
    icon: Play,
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Social Studies",
    description: "History, geography, civics, and cultural studies",
    lessons: 35,
    duration: "35 min",
    difficulty: "Elementary",
    icon: Users,
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Art",
    description: "Advanced art techniques, art history, and creative projects",
    lessons: 25,
    duration: "50 min",
    difficulty: "Elementary",
    icon: Star,
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Music",
    description: "Music theory, instruments, and performance skills",
    lessons: 22,
    duration: "40 min",
    difficulty: "Elementary",
    icon: Play,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Physical Education",
    description: "Sports skills, fitness, and teamwork activities",
    lessons: 20,
    duration: "50 min",
    difficulty: "Elementary",
    icon: Users,
    color: "bg-red-100 text-red-700",
  },
  {
    name: "Technology",
    description: "Digital citizenship, coding basics, and computer skills",
    lessons: 18,
    duration: "30 min",
    difficulty: "Elementary",
    icon: Laptop,
    color: "bg-teal-100 text-teal-700",
  },
]

export default function Grade35Page() {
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
            <Button variant="outline" onClick={exitLearning} className="mb-4 bg-transparent">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Subjects
            </Button>

            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold">{learningSubject} Learning</h1>
              <div className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-xl">{currentQ.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {currentQ.options.map((option, index) => {
                  let buttonClass = "w-full text-left p-4 rounded-lg border transition-all duration-200 "

                  if (showExplanation) {
                    if (index === currentQ.correct) {
                      buttonClass += "bg-green-100 border-green-300 text-green-800"
                    } else if (index === selectedAnswer && index !== currentQ.correct) {
                      buttonClass += "bg-red-100 border-red-300 text-red-800"
                    } else {
                      buttonClass += "bg-gray-50 border-gray-200 text-gray-600"
                    }
                  } else {
                    if (selectedAnswer === index) {
                      buttonClass += "bg-green-100 border-green-300 text-green-800"
                    } else {
                      buttonClass += "bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300"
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
                        <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                        {option}
                      </div>
                    </button>
                  )
                })}
              </div>

              {showExplanation && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-800 mb-2">Explanation:</h4>
                  <p className="text-green-700">{currentQ.explanation}</p>
                </div>
              )}

              {selectedAnswer !== null && !showExplanation && (
                <div className="mt-6 flex justify-center">
                  <Button onClick={submitAnswer} className="bg-green-600 hover:bg-green-700">
                    Submit Answer
                  </Button>
                </div>
              )}

              {showExplanation && (
                <div className="mt-6 flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    Score: {score} / {completedQuestions + 1}
                  </div>
                  <Button onClick={nextQuestion}>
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
      <section className="bg-gradient-to-r from-green-400 to-green-600 text-white py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">Grades 3-5</h1>
            <p className="text-xl mb-2 opacity-90">Ages 8-11</p>
            <p className="text-lg opacity-80 mb-6">
              Core academic skills and digital literacy development with hands-on learning experiences and critical
              thinking activities.
            </p>
            <div className="flex items-center gap-4">
              <Badge className="bg-white/20 text-white border-white/30">8 Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30">265 Total Lessons</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-16">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold mb-4">Subject Areas</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Build strong foundational skills across all subject areas with engaging content designed for elementary
              learners.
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
                      className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white hover:opacity-90"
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
