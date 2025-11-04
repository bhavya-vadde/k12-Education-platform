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
  Globe,
  Briefcase,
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
      question: "What is the main theme of Shakespeare's Hamlet?",
      options: ["Love", "Revenge and moral corruption", "Adventure", "Comedy"],
      correct: 1,
      explanation:
        "Hamlet explores themes of revenge, moral corruption, and the complexity of human nature through the prince's quest to avenge his father's murder.",
    },
    {
      question: "Which literary device is used in 'The wind whispered through the trees'?",
      options: ["Metaphor", "Simile", "Personification", "Alliteration"],
      correct: 2,
      explanation:
        "Personification gives human qualities (whispering) to non-human things (wind), making the description more vivid and engaging.",
    },
    {
      question: "What is a thesis statement?",
      options: ["The conclusion", "The main argument of an essay", "A question", "A quote"],
      correct: 1,
      explanation:
        "A thesis statement presents the main argument or central claim of an essay, typically found in the introduction paragraph.",
    },
    {
      question: "Which point of view uses 'he,' 'she,' and 'they' but knows all characters' thoughts?",
      options: ["First person", "Second person", "Third person limited", "Third person omniscient"],
      correct: 3,
      explanation:
        "Third person omniscient uses third person pronouns and allows the narrator to know the thoughts and feelings of all characters.",
    },
    {
      question: "What is iambic pentameter?",
      options: ["A type of rhyme", "A poetic meter with 10 syllables per line", "A stanza form", "A literary theme"],
      correct: 1,
      explanation:
        "Iambic pentameter is a poetic meter consisting of five iambs (unstressed-stressed syllable pairs) per line, totaling 10 syllables.",
    },
    {
      question: "Which rhetorical appeal uses logic and reasoning?",
      options: ["Ethos", "Pathos", "Logos", "Kairos"],
      correct: 2,
      explanation:
        "Logos appeals to logic and reasoning through facts, statistics, and logical arguments to persuade the audience.",
    },
    {
      question: "What is the difference between denotation and connotation?",
      options: [
        "There is no difference",
        "Denotation is literal meaning, connotation is implied meaning",
        "Connotation is literal meaning, denotation is implied meaning",
        "Both refer to dictionary definitions",
      ],
      correct: 1,
      explanation:
        "Denotation is the literal, dictionary definition of a word, while connotation refers to the implied or suggested meanings and emotions associated with a word.",
    },
    {
      question: "Which sentence contains a dangling modifier?",
      options: [
        "Walking to school, the rain started falling",
        "The rain started falling while I walked to school",
        "I walked to school in the rain",
        "The rain fell as I walked to school",
      ],
      correct: 0,
      explanation:
        "A dangling modifier occurs when the subject being modified is unclear. In this case, it seems like the rain is walking to school, which is illogical.",
    },
    {
      question: "What is the purpose of a topic sentence?",
      options: [
        "To conclude the paragraph",
        "To introduce the main idea of the paragraph",
        "To provide evidence",
        "To ask a question",
      ],
      correct: 1,
      explanation:
        "A topic sentence introduces the main idea of a paragraph and helps guide the reader through the paragraph's content.",
    },
    {
      question: "Which literary period is characterized by a focus on emotion and nature?",
      options: ["Neoclassicism", "Romanticism", "Realism", "Modernism"],
      correct: 1,
      explanation:
        "Romanticism emphasized emotion, imagination, and the beauty of nature, often as a reaction against the rationalism of the Enlightenment.",
    },
  ],
  Math: [
    {
      question: "What is the slope of the line y = 3x + 5?",
      options: ["3", "5", "-3", "8"],
      correct: 0,
      explanation:
        "In the slope-intercept form y = mx + b, the coefficient of x (m) represents the slope. Here, m = 3.",
    },
    {
      question: "Solve for x: 2x + 7 = 15",
      options: ["4", "8", "11", "22"],
      correct: 0,
      explanation: "Subtract 7 from both sides: 2x = 8. Then divide both sides by 2: x = 4.",
    },
    {
      question: "What is the area of a circle with radius 6?",
      options: ["12π", "36π", "6π", "18π"],
      correct: 1,
      explanation: "The area of a circle is πr². With radius 6, the area is π(6)² = 36π square units.",
    },
    {
      question: "Which function represents exponential growth?",
      options: ["y = x²", "y = 2x", "y = 2^x", "y = x + 2"],
      correct: 2,
      explanation:
        "Exponential growth is represented by y = a^x where a > 1. Here, y = 2^x shows exponential growth with base 2.",
    },
    {
      question: "What is the vertex of the parabola y = x² - 4x + 3?",
      options: ["(2, -1)", "(2, 1)", "(-2, -1)", "(-2, 1)"],
      correct: 0,
      explanation:
        "For y = ax² + bx + c, the x-coordinate of the vertex is -b/(2a). Here: x = -(-4)/(2·1) = 2. When x = 2, y = 4 - 8 + 3 = -1.",
    },
    {
      question: "Simplify: (3x²)(4x³)",
      options: ["12x⁵", "12x⁶", "7x⁵", "7x⁶"],
      correct: 0,
      explanation: "When multiplying terms with the same base, add the exponents: (3x²)(4x³) = 3·4·x²⁺³ = 12x⁵.",
    },
    {
      question: "What is the solution to the system: x + y = 5, x - y = 1?",
      options: ["(3, 2)", "(2, 3)", "(4, 1)", "(1, 4)"],
      correct: 0,
      explanation:
        "Adding the equations: 2x = 6, so x = 3. Substituting back: 3 + y = 5, so y = 2. The solution is (3, 2).",
    },
    {
      question: "What is the domain of f(x) = 1/(x - 2)?",
      options: ["All real numbers", "x ≠ 2", "x > 2", "x < 2"],
      correct: 1,
      explanation:
        "The function is undefined when the denominator equals zero. Since x - 2 = 0 when x = 2, the domain is all real numbers except x = 2.",
    },
    {
      question: "Factor: x² - 9",
      options: ["(x - 3)(x - 3)", "(x + 3)(x + 3)", "(x - 3)(x + 3)", "Cannot be factored"],
      correct: 2,
      explanation: "This is a difference of squares: a² - b² = (a - b)(a + b). So x² - 9 = x² - 3² = (x - 3)(x + 3).",
    },
    {
      question: "What is log₂(8)?",
      options: ["2", "3", "4", "6"],
      correct: 1,
      explanation: "log₂(8) asks 'what power of 2 equals 8?' Since 2³ = 8, the answer is 3.",
    },
  ],
  Science: [
    {
      question: "What is the chemical formula for water?",
      options: ["H₂O", "CO₂", "NaCl", "CH₄"],
      correct: 0,
      explanation:
        "Water consists of two hydrogen atoms bonded to one oxygen atom, giving it the chemical formula H₂O.",
    },
    {
      question: "Which organelle is known as the 'powerhouse of the cell'?",
      options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
      correct: 2,
      explanation:
        "Mitochondria produce ATP (energy) for the cell through cellular respiration, earning them the nickname 'powerhouse of the cell'.",
    },
    {
      question: "What is Newton's first law of motion?",
      options: [
        "F = ma",
        "An object at rest stays at rest unless acted upon by a force",
        "For every action there is an equal and opposite reaction",
        "Energy cannot be created or destroyed",
      ],
      correct: 1,
      explanation:
        "Newton's first law, also called the law of inertia, states that an object at rest stays at rest and an object in motion stays in motion unless acted upon by an unbalanced force.",
    },
    {
      question: "What type of bond forms between sodium and chlorine in salt?",
      options: ["Covalent", "Ionic", "Metallic", "Hydrogen"],
      correct: 1,
      explanation:
        "Sodium (metal) loses an electron to chlorine (nonmetal), creating charged ions that attract each other, forming an ionic bond.",
    },
    {
      question: "Which blood type is considered the universal donor?",
      options: ["A", "B", "AB", "O"],
      correct: 3,
      explanation:
        "Type O blood has no A or B antigens, so it can be donated to people with any blood type without causing an immune reaction.",
    },
    {
      question: "What is the speed of light in a vacuum?",
      options: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10¹⁰ m/s", "3 × 10⁴ m/s"],
      correct: 0,
      explanation:
        "The speed of light in a vacuum is approximately 3 × 10⁸ meters per second, which is about 300,000 kilometers per second.",
    },
    {
      question: "What process do plants use to make their own food?",
      options: ["Cellular respiration", "Photosynthesis", "Fermentation", "Digestion"],
      correct: 1,
      explanation:
        "Photosynthesis is the process by which plants use sunlight, carbon dioxide, and water to produce glucose and oxygen.",
    },
    {
      question: "Which planet is closest to the Sun?",
      options: ["Venus", "Earth", "Mercury", "Mars"],
      correct: 2,
      explanation:
        "Mercury is the innermost planet in our solar system, orbiting closest to the Sun at an average distance of about 58 million kilometers.",
    },
    {
      question: "What is the pH of pure water?",
      options: ["0", "7", "14", "1"],
      correct: 1,
      explanation:
        "Pure water has a pH of 7, which is considered neutral. Values below 7 are acidic, and values above 7 are basic.",
    },
    {
      question: "Which gas makes up about 78% of Earth's atmosphere?",
      options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"],
      correct: 2,
      explanation:
        "Nitrogen makes up approximately 78% of Earth's atmosphere, while oxygen makes up about 21%, and other gases make up the remaining 1%.",
    },
  ],
  "Social Studies": [
    {
      question: "What document begins with 'We the People'?",
      options: ["Declaration of Independence", "Bill of Rights", "Constitution", "Articles of Confederation"],
      correct: 2,
      explanation:
        "The U.S. Constitution begins with the preamble 'We the People of the United States, in Order to form a more perfect Union...'",
    },
    {
      question: "Which war was fought from 1861-1865?",
      options: ["Revolutionary War", "War of 1812", "Civil War", "World War I"],
      correct: 2,
      explanation:
        "The American Civil War was fought from 1861-1865 between the Union (North) and the Confederacy (South) over issues including slavery and states' rights.",
    },
    {
      question: "What is the term for a government ruled by the people?",
      options: ["Monarchy", "Democracy", "Dictatorship", "Oligarchy"],
      correct: 1,
      explanation:
        "Democracy is a form of government where power is held by the people, either directly or through elected representatives.",
    },
    {
      question: "Which amendment gave women the right to vote?",
      options: ["15th", "17th", "19th", "21st"],
      correct: 2,
      explanation:
        "The 19th Amendment, ratified in 1920, prohibited denying the right to vote based on sex, effectively giving women the right to vote.",
    },
    {
      question: "What was the main cause of World War I?",
      options: ["Economic depression", "Assassination of Archduke Franz Ferdinand", "Pearl Harbor attack", "Holocaust"],
      correct: 1,
      explanation:
        "The assassination of Archduke Franz Ferdinand of Austria-Hungary in 1914 triggered a chain of events that led to World War I due to complex alliance systems.",
    },
    {
      question: "Which economic system is based on supply and demand?",
      options: ["Socialism", "Communism", "Capitalism", "Feudalism"],
      correct: 2,
      explanation:
        "Capitalism is an economic system where prices, production, and distribution are determined by supply and demand in a free market.",
    },
    {
      question: "What was the purpose of the Underground Railroad?",
      options: [
        "Transportation system",
        "Help enslaved people escape to freedom",
        "Mining operation",
        "Communication network",
      ],
      correct: 1,
      explanation:
        "The Underground Railroad was a network of secret routes and safe houses used to help enslaved African Americans escape to free states and Canada.",
    },
    {
      question: "Which branch of government interprets laws?",
      options: ["Executive", "Legislative", "Judicial", "Administrative"],
      correct: 2,
      explanation:
        "The judicial branch, headed by the Supreme Court, interprets laws and determines their constitutionality.",
    },
    {
      question: "What was the Great Depression?",
      options: ["A war", "An economic downturn in the 1930s", "A natural disaster", "A political movement"],
      correct: 1,
      explanation:
        "The Great Depression was a severe economic downturn that lasted from 1929 to the late 1930s, characterized by high unemployment and widespread poverty.",
    },
    {
      question: "Which document declared American independence from Britain?",
      options: ["Constitution", "Bill of Rights", "Declaration of Independence", "Magna Carta"],
      correct: 2,
      explanation:
        "The Declaration of Independence, adopted on July 4, 1776, declared the thirteen American colonies' independence from British rule.",
    },
  ],
  "World Languages": [
    {
      question: "What does 'Hola' mean in Spanish?",
      options: ["Goodbye", "Hello", "Thank you", "Please"],
      correct: 1,
      explanation:
        "'Hola' is the Spanish greeting meaning 'hello' or 'hi', commonly used in both formal and informal situations.",
    },
    {
      question: "Which language family does English belong to?",
      options: ["Romance", "Germanic", "Slavic", "Celtic"],
      correct: 1,
      explanation:
        "English belongs to the Germanic language family, sharing roots with German, Dutch, and Scandinavian languages.",
    },
    {
      question: "What is the most spoken language in the world by native speakers?",
      options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
      correct: 2,
      explanation:
        "Mandarin Chinese has the most native speakers in the world, with over 900 million people speaking it as their first language.",
    },
    {
      question: "In French, what does 'Bonjour' mean?",
      options: ["Good evening", "Good morning/Hello", "Goodbye", "Good night"],
      correct: 1,
      explanation:
        "'Bonjour' is a French greeting meaning 'good morning' or 'hello', typically used during daytime hours.",
    },
    {
      question: "Which writing system is used for Japanese?",
      options: ["Only Hiragana", "Only Katakana", "Only Kanji", "Hiragana, Katakana, and Kanji"],
      correct: 3,
      explanation:
        "Japanese uses three writing systems: Hiragana (for native words), Katakana (for foreign words), and Kanji (Chinese characters).",
    },
    {
      question: "What does 'Gracias' mean in Spanish?",
      options: ["Please", "Excuse me", "Thank you", "You're welcome"],
      correct: 2,
      explanation:
        "'Gracias' means 'thank you' in Spanish and is one of the most essential phrases for polite communication.",
    },
    {
      question: "Which language is considered a 'dead language'?",
      options: ["Spanish", "Latin", "French", "German"],
      correct: 1,
      explanation:
        "Latin is considered a 'dead language' because it's no longer spoken as a native language, though it's still used in academic, legal, and religious contexts.",
    },
    {
      question: "In German, what does 'Guten Tag' mean?",
      options: ["Good night", "Good morning", "Good day/Hello", "Goodbye"],
      correct: 2,
      explanation:
        "'Guten Tag' is a German greeting meaning 'good day' or 'hello', commonly used as a polite daytime greeting.",
    },
    {
      question: "Which Romance language is spoken in Brazil?",
      options: ["Spanish", "French", "Italian", "Portuguese"],
      correct: 3,
      explanation:
        "Portuguese is the official language of Brazil, brought by Portuguese colonizers and now spoken by over 200 million Brazilians.",
    },
    {
      question: "What is the study of language structure called?",
      options: ["Phonetics", "Grammar", "Linguistics", "Etymology"],
      correct: 2,
      explanation:
        "Linguistics is the scientific study of language structure, including grammar, phonetics, semantics, and language evolution.",
    },
  ],
  Art: [
    {
      question: "Who painted the Mona Lisa?",
      options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
      correct: 2,
      explanation:
        "Leonardo da Vinci painted the Mona Lisa between 1503-1519. It's one of the most famous paintings in the world, housed in the Louvre Museum.",
    },
    {
      question: "What art movement is characterized by small, visible brushstrokes?",
      options: ["Cubism", "Impressionism", "Surrealism", "Abstract Expressionism"],
      correct: 1,
      explanation:
        "Impressionism, developed in the 1870s, is characterized by small, visible brushstrokes and an emphasis on capturing light and its changing qualities.",
    },
    {
      question: "Which color is NOT a primary color?",
      options: ["Red", "Blue", "Green", "Yellow"],
      correct: 2,
      explanation:
        "Green is a secondary color made by mixing blue and yellow. The primary colors are red, blue, and yellow.",
    },
    {
      question: "What is the technique of creating an image by assembling small pieces of colored material?",
      options: ["Fresco", "Mosaic", "Collage", "Etching"],
      correct: 1,
      explanation:
        "A mosaic is created by assembling small pieces of colored stone, glass, or other materials to form patterns or pictures.",
    },
    {
      question: "Who sculpted 'David'?",
      options: ["Leonardo da Vinci", "Donatello", "Michelangelo", "Rodin"],
      correct: 2,
      explanation:
        "Michelangelo sculpted the famous marble statue 'David' between 1501-1504. It depicts the biblical hero David and stands in Florence, Italy.",
    },
    {
      question: "What is the art of beautiful handwriting called?",
      options: ["Typography", "Calligraphy", "Lithography", "Photography"],
      correct: 1,
      explanation:
        "Calligraphy is the art of beautiful handwriting, often considered both a visual art and a practical skill.",
    },
    {
      question: "Which artist is famous for cutting off his ear?",
      options: ["Pablo Picasso", "Vincent van Gogh", "Claude Monet", "Salvador Dalí"],
      correct: 1,
      explanation:
        "Vincent van Gogh famously cut off part of his left ear in 1888 during a mental health crisis, an event that has become part of art history legend.",
    },
    {
      question: "What does 'chiaroscuro' refer to in art?",
      options: ["Bright colors", "The contrast between light and dark", "Abstract shapes", "Realistic proportions"],
      correct: 1,
      explanation:
        "Chiaroscuro is an art technique that uses strong contrasts between light and dark to create dramatic effects and three-dimensional forms.",
    },
    {
      question: "Which art movement did Pablo Picasso help found?",
      options: ["Impressionism", "Surrealism", "Cubism", "Pop Art"],
      correct: 2,
      explanation:
        "Pablo Picasso, along with Georges Braque, founded Cubism in the early 20th century, revolutionizing European painting and sculpture.",
    },
    {
      question: "What is a self-portrait?",
      options: [
        "A portrait of a family member",
        "A portrait painted by someone else",
        "A portrait an artist makes of themselves",
        "A portrait of a famous person",
      ],
      correct: 2,
      explanation:
        "A self-portrait is a representation of an artist drawn, painted, or sculpted by the artist themselves, often used to explore identity and artistic skill.",
    },
  ],
  Music: [
    {
      question: "How many lines are in a musical staff?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "A musical staff consists of five horizontal lines and four spaces, used to notate musical pitches.",
    },
    {
      question: "What does 'forte' mean in music?",
      options: ["Soft", "Loud", "Fast", "Slow"],
      correct: 1,
      explanation:
        "'Forte' (f) is an Italian musical term meaning 'loud' or 'strong', indicating that the music should be played with force.",
    },
    {
      question: "Which composer wrote 'The Four Seasons'?",
      options: ["Bach", "Mozart", "Vivaldi", "Beethoven"],
      correct: 2,
      explanation:
        "Antonio Vivaldi composed 'The Four Seasons' around 1720, a set of four violin concertos representing spring, summer, autumn, and winter.",
    },
    {
      question: "What is the term for a group of musicians playing together?",
      options: ["Solo", "Duet", "Ensemble", "Chorus"],
      correct: 2,
      explanation:
        "An ensemble is any group of musicians performing together, ranging from small chamber groups to large orchestras.",
    },
    {
      question: "How many beats does a whole note receive in 4/4 time?",
      options: ["1", "2", "3", "4"],
      correct: 3,
      explanation: "In 4/4 time signature, a whole note receives 4 beats, lasting for the entire measure.",
    },
    {
      question: "What is the highest female singing voice?",
      options: ["Alto", "Soprano", "Mezzo-soprano", "Contralto"],
      correct: 1,
      explanation: "Soprano is the highest female singing voice, typically ranging from middle C to high C and beyond.",
    },
    {
      question: "Which instrument family does the trumpet belong to?",
      options: ["Woodwind", "Brass", "Percussion", "String"],
      correct: 1,
      explanation:
        "The trumpet belongs to the brass family of instruments, which produce sound through lip vibration in a metal mouthpiece.",
    },
    {
      question: "What does 'allegro' mean in music?",
      options: ["Very slow", "Slow", "Fast", "Very fast"],
      correct: 2,
      explanation:
        "'Allegro' is an Italian musical term meaning 'fast' or 'lively', indicating a quick, cheerful tempo.",
    },
    {
      question: "How many symphonies did Beethoven compose?",
      options: ["7", "8", "9", "10"],
      correct: 2,
      explanation:
        "Ludwig van Beethoven composed nine symphonies, with his 9th Symphony being famous for including 'Ode to Joy' in its final movement.",
    },
    {
      question: "What is a musical scale with 8 notes called?",
      options: ["Pentatonic", "Chromatic", "Octave", "Diminished"],
      correct: 2,
      explanation:
        "An octave is a musical interval spanning eight notes, where the eighth note has twice the frequency of the first note.",
    },
  ],
  "Physical Education": [
    {
      question: "How many players are on a volleyball team during play?",
      options: ["5", "6", "7", "8"],
      correct: 1,
      explanation:
        "A volleyball team has 6 players on the court during play: 3 in the front row and 3 in the back row.",
    },
    {
      question: "What is the maximum heart rate formula for exercise?",
      options: ["200 - age", "220 - age", "180 - age", "250 - age"],
      correct: 1,
      explanation:
        "The commonly used formula for maximum heart rate is 220 minus your age, though individual variations exist.",
    },
    {
      question: "How many calories does one pound of fat equal?",
      options: ["2,500", "3,000", "3,500", "4,000"],
      correct: 2,
      explanation:
        "One pound of fat equals approximately 3,500 calories, which is why creating a 3,500-calorie deficit leads to about 1 pound of weight loss.",
    },
    {
      question: "What does BMI stand for?",
      options: ["Basic Metabolic Index", "Body Mass Index", "Basal Metabolic Indicator", "Body Muscle Index"],
      correct: 1,
      explanation:
        "BMI stands for Body Mass Index, a measure that uses height and weight to determine if a person is underweight, normal weight, overweight, or obese.",
    },
    {
      question: "Which component of fitness relates to the range of motion in joints?",
      options: ["Strength", "Endurance", "Flexibility", "Power"],
      correct: 2,
      explanation:
        "Flexibility refers to the range of motion available in joints and is an important component of overall fitness and injury prevention.",
    },
    {
      question: "How long should you hold a static stretch?",
      options: ["5-10 seconds", "15-30 seconds", "45-60 seconds", "2-3 minutes"],
      correct: 1,
      explanation:
        "Static stretches should be held for 15-30 seconds to effectively improve flexibility without causing injury.",
    },
    {
      question: "What is the recommended amount of moderate exercise per week for adults?",
      options: ["75 minutes", "150 minutes", "300 minutes", "450 minutes"],
      correct: 1,
      explanation:
        "The CDC recommends at least 150 minutes of moderate-intensity aerobic activity per week for adults, plus muscle-strengthening activities.",
    },
    {
      question: "Which energy system is used for activities lasting 2-3 minutes?",
      options: ["Phosphocreatine system", "Glycolytic system", "Oxidative system", "Anaerobic system"],
      correct: 1,
      explanation:
        "The glycolytic system (anaerobic glycolysis) provides energy for high-intensity activities lasting approximately 2-3 minutes.",
    },
    {
      question: "What is the principle of progressive overload?",
      options: [
        "Exercising every day",
        "Gradually increasing exercise intensity",
        "Doing the same workout repeatedly",
        "Exercising for longer periods",
      ],
      correct: 1,
      explanation:
        "Progressive overload involves gradually increasing the intensity, duration, or frequency of exercise to continue making fitness improvements.",
    },
    {
      question: "Which macronutrient provides 4 calories per gram?",
      options: ["Fat only", "Protein only", "Carbohydrates only", "Both protein and carbohydrates"],
      correct: 3,
      explanation:
        "Both protein and carbohydrates provide 4 calories per gram, while fat provides 9 calories per gram.",
    },
  ],
  Technology: [
    {
      question: "What does HTML stand for?",
      options: [
        "Hypertext Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyperlink and Text Markup Language",
      ],
      correct: 0,
      explanation:
        "HTML stands for Hypertext Markup Language, the standard markup language used to create web pages and web applications.",
    },
    {
      question: "Which programming language is known for its use in web development and has a snake as its mascot?",
      options: ["Java", "Python", "C++", "JavaScript"],
      correct: 1,
      explanation:
        "Python is known for its simplicity and versatility, with a snake as its mascot. It's widely used in web development, data science, and automation.",
    },
    {
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Unit",
        "Computer Processing Unit",
      ],
      correct: 0,
      explanation:
        "CPU stands for Central Processing Unit, often called the 'brain' of the computer that executes instructions and performs calculations.",
    },
    {
      question: "Which company developed the Java programming language?",
      options: ["Microsoft", "Apple", "Sun Microsystems", "Google"],
      correct: 2,
      explanation:
        "Java was developed by Sun Microsystems in the mid-1990s. Sun was later acquired by Oracle Corporation in 2010.",
    },
    {
      question: "What does the acronym 'URL' stand for?",
      options: [
        "Universal Resource Locator",
        "Uniform Resource Locator",
        "Universal Reference Link",
        "Uniform Reference Locator",
      ],
      correct: 1,
      explanation:
        "URL stands for Uniform Resource Locator, which is the address used to access resources on the internet.",
    },
    {
      question: "Which of these is NOT a programming language?",
      options: ["Python", "JavaScript", "Photoshop", "C++"],
      correct: 2,
      explanation:
        "Photoshop is image editing software, not a programming language. Python, JavaScript, and C++ are all programming languages.",
    },
    {
      question: "What is the binary representation of the decimal number 8?",
      options: ["1000", "1010", "1100", "1001"],
      correct: 0,
      explanation: "The decimal number 8 is represented as 1000 in binary (2³ = 8).",
    },
    {
      question: "Which protocol is used to transfer web pages?",
      options: ["FTP", "SMTP", "HTTP", "POP3"],
      correct: 2,
      explanation:
        "HTTP (Hypertext Transfer Protocol) is used to transfer web pages and other resources over the internet.",
    },
    {
      question: "What does 'debugging' mean in programming?",
      options: ["Writing new code", "Finding and fixing errors in code", "Deleting old code", "Commenting code"],
      correct: 1,
      explanation:
        "Debugging is the process of finding and fixing errors (bugs) in computer programs to ensure they work correctly.",
    },
    {
      question: "Which storage unit is the largest?",
      options: ["Gigabyte", "Megabyte", "Terabyte", "Kilobyte"],
      correct: 2,
      explanation: "A terabyte (TB) is the largest unit listed: 1 TB = 1,000 GB = 1,000,000 MB = 1,000,000,000 KB.",
    },
  ],
  "Career Prep": [
    {
      question: "What should you do first when preparing for a job interview?",
      options: ["Choose what to wear", "Research the company", "Practice handshakes", "Prepare questions to ask"],
      correct: 1,
      explanation:
        "Researching the company is crucial first step as it helps you understand their values, mission, and needs, allowing you to tailor your responses effectively.",
    },
    {
      question: "Which of these is NOT typically included in a resume?",
      options: ["Work experience", "Education", "Personal hobbies", "Social Security number"],
      correct: 3,
      explanation:
        "Social Security numbers should never be included on a resume for security reasons. Personal information like this is only provided after a job offer.",
    },
    {
      question: "What is networking in a professional context?",
      options: [
        "Computer connections",
        "Building professional relationships",
        "Social media usage",
        "Internet browsing",
      ],
      correct: 1,
      explanation:
        "Professional networking involves building and maintaining relationships with people in your field to share information, advice, and opportunities.",
    },
    {
      question: "What is the purpose of a cover letter?",
      options: [
        "To replace your resume",
        "To introduce yourself and explain your interest",
        "To list all your skills",
        "To provide references",
      ],
      correct: 1,
      explanation:
        "A cover letter introduces you to the employer, explains your interest in the position, and highlights relevant qualifications that make you a good fit.",
    },
    {
      question: "Which soft skill is most valued by employers?",
      options: ["Technical expertise", "Communication", "Speed", "Independence"],
      correct: 1,
      explanation:
        "Communication skills are consistently ranked as the most important soft skill by employers, as they're essential for teamwork and customer relations.",
    },
    {
      question: "What should you do if you don't know the answer to an interview question?",
      options: [
        "Make up an answer",
        "Say 'I don't know' and move on",
        "Be honest and explain how you would find the answer",
        "Change the subject",
      ],
      correct: 2,
      explanation:
        "Being honest about not knowing something while demonstrating problem-solving skills and willingness to learn shows integrity and adaptability.",
    },
    {
      question: "What is a professional reference?",
      options: [
        "A family member",
        "A friend from school",
        "Someone who can speak to your work abilities",
        "Your social media profile",
      ],
      correct: 2,
      explanation:
        "A professional reference is someone who can speak to your work abilities, character, and qualifications, typically a former supervisor, teacher, or mentor.",
    },
    {
      question: "How long should a typical resume be for a high school student?",
      options: ["3-4 pages", "2-3 pages", "1-2 pages", "As long as needed"],
      correct: 2,
      explanation:
        "For high school students and entry-level positions, a resume should typically be 1-2 pages, focusing on relevant experience, skills, and achievements.",
    },
    {
      question: "What is the best way to follow up after a job interview?",
      options: [
        "Call every day until you get an answer",
        "Send a thank-you email within 24 hours",
        "Wait for them to contact you",
        "Send a gift to the interviewer",
      ],
      correct: 1,
      explanation:
        "Sending a thank-you email within 24 hours shows professionalism, reinforces your interest, and provides an opportunity to address any concerns.",
    },
    {
      question: "What does 'work-life balance' mean?",
      options: [
        "Working from home",
        "Having equal time for work and personal life",
        "Working part-time only",
        "Never working overtime",
      ],
      correct: 1,
      explanation:
        "Work-life balance refers to maintaining a healthy equilibrium between professional responsibilities and personal activities, relationships, and well-being.",
    },
  ],
}

const subjects = [
  {
    name: "English",
    description: "Advanced literature, research writing, and communication skills",
    lessons: 75,
    duration: "50 min",
    difficulty: "Advanced",
    icon: BookOpen,
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Math",
    description: "Algebra II, geometry, and pre-calculus foundations",
    lessons: 70,
    duration: "55 min",
    difficulty: "Advanced",
    icon: Star,
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Science",
    description: "Advanced biology, chemistry, and physics with lab work",
    lessons: 65,
    duration: "60 min",
    difficulty: "Advanced",
    icon: Play,
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Social Studies",
    description: "World history, economics, and political science",
    lessons: 55,
    duration: "50 min",
    difficulty: "Advanced",
    icon: Users,
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "World Languages",
    description: "Intermediate language skills and cultural studies",
    lessons: 50,
    duration: "45 min",
    difficulty: "Advanced",
    icon: Globe,
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    name: "Art",
    description: "Portfolio development and advanced artistic techniques",
    lessons: 35,
    duration: "60 min",
    difficulty: "Advanced",
    icon: Star,
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Music",
    description: "Advanced performance, composition, and music theory",
    lessons: 32,
    duration: "50 min",
    difficulty: "Advanced",
    icon: Play,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Physical Education",
    description: "Advanced fitness, sports leadership, and health science",
    lessons: 30,
    duration: "60 min",
    difficulty: "Advanced",
    icon: Users,
    color: "bg-red-100 text-red-700",
  },
  {
    name: "Technology",
    description: "Advanced programming, robotics, and digital design",
    lessons: 28,
    duration: "55 min",
    difficulty: "Advanced",
    icon: Laptop,
    color: "bg-teal-100 text-teal-700",
  },
  {
    name: "Career Prep",
    description: "Career exploration, internships, and professional skills",
    lessons: 25,
    duration: "45 min",
    difficulty: "Advanced",
    icon: Briefcase,
    color: "bg-amber-100 text-amber-700",
  },
]

export default function Grade910Page() {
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
                className="bg-orange-500 h-2 rounded-full transition-all duration-300"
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
      <section className="bg-gradient-to-r from-orange-400 to-orange-600 text-white py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">Grades 9-10</h1>
            <p className="text-xl mb-2 opacity-90">Ages 14-16</p>
            <p className="text-lg opacity-80 mb-6">
              High school foundation with electives, advanced coursework, and career exploration opportunities to
              prepare for upper-level studies.
            </p>
            <div className="flex items-center gap-4">
              <Badge className="bg-white/20 text-white border-white/30">10 Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30">465 Total Lessons</Badge>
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
              Rigorous high school curriculum with advanced coursework and career preparation to build college and
              career readiness.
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
                      className="w-full bg-gradient-to-r from-orange-400 to-orange-600 text-white hover:opacity-90"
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
