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
  Heart,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"
import { useState } from "react"

const subjectMCQs = {
  English: [
    {
      question: "What is the main theme of Romeo and Juliet?",
      options: ["Adventure", "Love and fate", "War", "Friendship"],
      correct: 1,
      explanation: "Romeo and Juliet is primarily about tragic love and how fate determines the lovers' destiny.",
    },
    {
      question: "Which literary device uses 'like' or 'as' to make comparisons?",
      options: ["Metaphor", "Simile", "Personification", "Alliteration"],
      correct: 1,
      explanation: "A simile uses 'like' or 'as' to compare two different things, such as 'brave as a lion'.",
    },
    {
      question: "What is the past tense of 'write'?",
      options: ["Writed", "Wrote", "Written", "Writing"],
      correct: 1,
      explanation: "The past tense of 'write' is 'wrote'. 'Written' is the past participle.",
    },
    {
      question: "In which point of view is 'I went to the store' written?",
      options: ["First person", "Second person", "Third person", "Fourth person"],
      correct: 0,
      explanation:
        "First person uses pronouns like 'I', 'me', and 'my' to tell the story from the narrator's perspective.",
    },
    {
      question: "What is an antonym for 'ancient'?",
      options: ["Old", "Modern", "Historic", "Traditional"],
      correct: 1,
      explanation: "Modern is the opposite of ancient. An antonym is a word with the opposite meaning.",
    },
    {
      question: "Which sentence is written in passive voice?",
      options: ["John ate the apple", "The apple was eaten by John", "John is eating", "John will eat"],
      correct: 1,
      explanation:
        "Passive voice occurs when the subject receives the action. 'The apple was eaten by John' shows the apple receiving the action.",
    },
    {
      question: "What is a synonym for 'happy'?",
      options: ["Sad", "Joyful", "Angry", "Tired"],
      correct: 1,
      explanation: "Joyful means the same as happy. A synonym is a word with the same or similar meaning.",
    },
    {
      question: "Which is an example of alliteration?",
      options: ["The cat sat", "Peter Piper picked", "It was raining", "She ran fast"],
      correct: 1,
      explanation:
        "Alliteration is the repetition of the same sound at the beginning of words, like 'Peter Piper picked'.",
    },
    {
      question: "What type of sentence is 'Stop running!'?",
      options: ["Declarative", "Interrogative", "Imperative", "Exclamatory"],
      correct: 2,
      explanation: "An imperative sentence gives a command or makes a request, like 'Stop running!'",
    },
    {
      question: "What is the plural of 'child'?",
      options: ["Childs", "Children", "Childes", "Child"],
      correct: 1,
      explanation: "The plural of 'child' is 'children'. This is an irregular plural form.",
    },
  ],
  Math: [
    {
      question: "What is 15% of 200?",
      options: ["25", "30", "35", "40"],
      correct: 1,
      explanation: "To find 15% of 200, multiply 200 × 0.15 = 30.",
    },
    {
      question: "If x + 7 = 15, what is x?",
      options: ["6", "7", "8", "9"],
      correct: 2,
      explanation: "To solve x + 7 = 15, subtract 7 from both sides: x = 15 - 7 = 8.",
    },
    {
      question: "What is the area of a rectangle with length 8 and width 5?",
      options: ["13", "26", "40", "80"],
      correct: 2,
      explanation: "Area of a rectangle = length × width = 8 × 5 = 40 square units.",
    },
    {
      question: "What is 2³?",
      options: ["6", "8", "9", "12"],
      correct: 1,
      explanation: "2³ means 2 × 2 × 2 = 8. The exponent tells you how many times to multiply the base by itself.",
    },
    {
      question: "What is the median of 3, 7, 2, 9, 5?",
      options: ["3", "5", "7", "9"],
      correct: 1,
      explanation: "First arrange in order: 2, 3, 5, 7, 9. The median is the middle number, which is 5.",
    },
    {
      question: "If a triangle has angles of 60° and 70°, what is the third angle?",
      options: ["40°", "50°", "60°", "70°"],
      correct: 1,
      explanation: "The sum of angles in a triangle is 180°. So 180° - 60° - 70° = 50°.",
    },
    {
      question: "What is 3/4 as a decimal?",
      options: ["0.25", "0.5", "0.75", "1.25"],
      correct: 2,
      explanation: "To convert 3/4 to decimal, divide 3 ÷ 4 = 0.75.",
    },
    {
      question: "What is the circumference of a circle with radius 3? (Use π ≈ 3.14)",
      options: ["9.42", "18.84", "28.26", "37.68"],
      correct: 1,
      explanation: "Circumference = 2πr = 2 × 3.14 × 3 = 18.84.",
    },
    {
      question: "If y = 2x + 3 and x = 4, what is y?",
      options: ["8", "9", "10", "11"],
      correct: 3,
      explanation: "Substitute x = 4 into y = 2x + 3: y = 2(4) + 3 = 8 + 3 = 11.",
    },
    {
      question: "What is the greatest common factor of 12 and 18?",
      options: ["2", "3", "6", "9"],
      correct: 2,
      explanation:
        "The factors of 12 are 1, 2, 3, 4, 6, 12. The factors of 18 are 1, 2, 3, 6, 9, 18. The greatest common factor is 6.",
    },
  ],
  Science: [
    {
      question: "What is the chemical symbol for water?",
      options: ["H2O", "CO2", "NaCl", "O2"],
      correct: 0,
      explanation: "Water is made of 2 hydrogen atoms and 1 oxygen atom, so its chemical formula is H2O.",
    },
    {
      question: "Which organelle is known as the 'powerhouse of the cell'?",
      options: ["Nucleus", "Mitochondria", "Ribosome", "Vacuole"],
      correct: 1,
      explanation:
        "Mitochondria produce energy (ATP) for the cell, earning them the nickname 'powerhouse of the cell'.",
    },
    {
      question: "What type of rock is formed from cooled magma?",
      options: ["Sedimentary", "Metamorphic", "Igneous", "Fossil"],
      correct: 2,
      explanation: "Igneous rocks form when magma or lava cools and solidifies.",
    },
    {
      question: "What is the speed of light in a vacuum?",
      options: ["300,000 km/s", "3,000,000 km/s", "30,000,000 km/s", "300,000,000 m/s"],
      correct: 3,
      explanation: "The speed of light in a vacuum is approximately 300,000,000 meters per second (3 × 10⁸ m/s).",
    },
    {
      question: "Which gas makes up about 78% of Earth's atmosphere?",
      options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"],
      correct: 2,
      explanation: "Nitrogen makes up about 78% of Earth's atmosphere, while oxygen makes up about 21%.",
    },
    {
      question: "What is the process by which plants make their own food?",
      options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
      correct: 1,
      explanation:
        "Photosynthesis is the process where plants use sunlight, water, and carbon dioxide to make glucose and oxygen.",
    },
    {
      question: "What is the smallest unit of matter?",
      options: ["Molecule", "Atom", "Cell", "Electron"],
      correct: 1,
      explanation: "An atom is the smallest unit of matter that retains the properties of an element.",
    },
    {
      question: "Which planet is closest to the Sun?",
      options: ["Venus", "Earth", "Mercury", "Mars"],
      correct: 2,
      explanation: "Mercury is the closest planet to the Sun in our solar system.",
    },
    {
      question: "What is the pH of pure water?",
      options: ["6", "7", "8", "9"],
      correct: 1,
      explanation: "Pure water has a pH of 7, which is neutral (neither acidic nor basic).",
    },
    {
      question: "What force keeps planets in orbit around the Sun?",
      options: ["Magnetism", "Friction", "Gravity", "Electricity"],
      correct: 2,
      explanation:
        "Gravity is the force that keeps planets in orbit around the Sun and holds the solar system together.",
    },
  ],
  "Social Studies": [
    {
      question: "Who wrote the Declaration of Independence?",
      options: ["George Washington", "Thomas Jefferson", "Benjamin Franklin", "John Adams"],
      correct: 1,
      explanation: "Thomas Jefferson was the primary author of the Declaration of Independence in 1776.",
    },
    {
      question: "What are the three branches of the U.S. government?",
      options: [
        "Federal, State, Local",
        "Executive, Legislative, Judicial",
        "Senate, House, Court",
        "President, Congress, Military",
      ],
      correct: 1,
      explanation: "The three branches are Executive (President), Legislative (Congress), and Judicial (Courts).",
    },
    {
      question: "Which continent is Egypt located on?",
      options: ["Asia", "Europe", "Africa", "Australia"],
      correct: 2,
      explanation:
        "Egypt is located in northeastern Africa, though part of it extends into Asia via the Sinai Peninsula.",
    },
    {
      question: "What was the main cause of World War I?",
      options: ["Economic depression", "Assassination of Archduke Franz Ferdinand", "Pearl Harbor attack", "Holocaust"],
      correct: 1,
      explanation:
        "The assassination of Archduke Franz Ferdinand of Austria-Hungary in 1914 triggered the start of World War I.",
    },
    {
      question: "What is the capital of Australia?",
      options: ["Sydney", "Melbourne", "Canberra", "Perth"],
      correct: 2,
      explanation: "Canberra is the capital city of Australia, though Sydney and Melbourne are larger cities.",
    },
    {
      question: "Which ancient civilization built the pyramids?",
      options: ["Greeks", "Romans", "Egyptians", "Babylonians"],
      correct: 2,
      explanation: "The ancient Egyptians built the pyramids, including the famous Great Pyramid of Giza.",
    },
    {
      question: "What is the longest river in the world?",
      options: ["Amazon", "Nile", "Mississippi", "Yangtze"],
      correct: 1,
      explanation:
        "The Nile River in Africa is generally considered the longest river in the world at about 4,135 miles.",
    },
    {
      question: "Who was the first President of the United States?",
      options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
      correct: 2,
      explanation: "George Washington was the first President of the United States, serving from 1789 to 1797.",
    },
    {
      question: "What is the study of maps called?",
      options: ["Geography", "Cartography", "Topography", "Geology"],
      correct: 1,
      explanation: "Cartography is the science and art of making maps and studying them.",
    },
    {
      question: "Which war was fought between the North and South in America?",
      options: ["Revolutionary War", "World War I", "Civil War", "War of 1812"],
      correct: 2,
      explanation: "The American Civil War (1861-1865) was fought between the Northern and Southern states.",
    },
  ],
  "World Languages": [
    {
      question: "What does 'Hola' mean in Spanish?",
      options: ["Goodbye", "Hello", "Thank you", "Please"],
      correct: 1,
      explanation: "'Hola' is the Spanish word for 'Hello' or 'Hi'.",
    },
    {
      question: "How do you say 'Thank you' in French?",
      options: ["Bonjour", "Au revoir", "Merci", "S'il vous plaît"],
      correct: 2,
      explanation: "'Merci' means 'Thank you' in French.",
    },
    {
      question: "What does 'Guten Tag' mean in German?",
      options: ["Good morning", "Good day", "Good evening", "Good night"],
      correct: 1,
      explanation: "'Guten Tag' is a German greeting meaning 'Good day' or 'Hello'.",
    },
    {
      question: "How do you say 'Water' in Spanish?",
      options: ["Agua", "Leche", "Jugo", "Café"],
      correct: 0,
      explanation: "'Agua' is the Spanish word for 'water'.",
    },
    {
      question: "What does 'Arigato' mean in Japanese?",
      options: ["Hello", "Goodbye", "Thank you", "Excuse me"],
      correct: 2,
      explanation: "'Arigato' means 'Thank you' in Japanese.",
    },
    {
      question: "How do you say 'Cat' in French?",
      options: ["Chien", "Chat", "Oiseau", "Poisson"],
      correct: 1,
      explanation: "'Chat' is the French word for 'cat'. 'Chien' means 'dog'.",
    },
    {
      question: "What does 'Buongiorno' mean in Italian?",
      options: ["Good evening", "Good morning", "Good night", "Good afternoon"],
      correct: 1,
      explanation: "'Buongiorno' means 'Good morning' or 'Good day' in Italian.",
    },
    {
      question: "How do you say 'Red' in Spanish?",
      options: ["Azul", "Verde", "Rojo", "Amarillo"],
      correct: 2,
      explanation: "'Rojo' means 'red' in Spanish. 'Azul' is blue, 'Verde' is green, and 'Amarillo' is yellow.",
    },
    {
      question: "What does 'Auf Wiedersehen' mean in German?",
      options: ["Hello", "Thank you", "Please", "Goodbye"],
      correct: 3,
      explanation: "'Auf Wiedersehen' means 'Goodbye' in German.",
    },
    {
      question: "How do you say 'One' in French?",
      options: ["Un", "Deux", "Trois", "Quatre"],
      correct: 0,
      explanation: "'Un' means 'one' in French. 'Deux' is two, 'Trois' is three, and 'Quatre' is four.",
    },
  ],
  Art: [
    {
      question: "Who painted the Mona Lisa?",
      options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
      correct: 2,
      explanation: "Leonardo da Vinci painted the famous Mona Lisa during the Renaissance period.",
    },
    {
      question: "What are the three primary colors?",
      options: ["Red, Blue, Yellow", "Red, Green, Blue", "Blue, Yellow, Orange", "Red, Blue, Green"],
      correct: 0,
      explanation: "The three primary colors are red, blue, and yellow. All other colors can be made by mixing these.",
    },
    {
      question: "What art movement was Pablo Picasso famous for?",
      options: ["Impressionism", "Cubism", "Surrealism", "Abstract Expressionism"],
      correct: 1,
      explanation: "Pablo Picasso was a founder and leading figure of the Cubism art movement.",
    },
    {
      question: "What is the technique of creating images by arranging small pieces of colored stone or glass?",
      options: ["Fresco", "Mosaic", "Collage", "Sculpture"],
      correct: 1,
      explanation:
        "A mosaic is created by arranging small pieces of colored stone, glass, or other materials to form images.",
    },
    {
      question: "Which artist cut off his own ear?",
      options: ["Pablo Picasso", "Vincent van Gogh", "Claude Monet", "Salvador Dalí"],
      correct: 1,
      explanation: "Vincent van Gogh famously cut off part of his ear during a mental health crisis in 1888.",
    },
    {
      question: "What is the art of beautiful handwriting called?",
      options: ["Typography", "Calligraphy", "Lithography", "Photography"],
      correct: 1,
      explanation: "Calligraphy is the art of beautiful, decorative handwriting or lettering.",
    },
    {
      question: "What colors do you mix to make purple?",
      options: ["Red and Yellow", "Blue and Yellow", "Red and Blue", "Green and Red"],
      correct: 2,
      explanation: "Purple is made by mixing red and blue. The exact shade depends on the proportions used.",
    },
    {
      question: "What is a sculpture made from clay that has been fired in a kiln called?",
      options: ["Bronze", "Marble", "Ceramic", "Plaster"],
      correct: 2,
      explanation:
        "Ceramic refers to objects made from clay that have been shaped and fired in a kiln at high temperatures.",
    },
    {
      question: "Who painted 'The Starry Night'?",
      options: ["Claude Monet", "Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci"],
      correct: 1,
      explanation: "Vincent van Gogh painted 'The Starry Night' in 1889 while he was in an asylum in France.",
    },
    {
      question: "What is the technique of painting on wet plaster called?",
      options: ["Oil painting", "Watercolor", "Fresco", "Acrylic"],
      correct: 2,
      explanation:
        "Fresco is a technique where paint is applied to wet plaster, allowing the paint to become part of the wall.",
    },
  ],
  Music: [
    {
      question: "How many strings does a standard guitar have?",
      options: ["4", "5", "6", "7"],
      correct: 2,
      explanation: "A standard guitar has 6 strings, typically tuned E-A-D-G-B-E from lowest to highest.",
    },
    {
      question: "What does 'forte' mean in music?",
      options: ["Soft", "Loud", "Fast", "Slow"],
      correct: 1,
      explanation: "'Forte' (f) is an Italian term meaning 'loud' or 'strong' in music dynamics.",
    },
    {
      question: "How many keys are on a full-size piano?",
      options: ["76", "88", "96", "104"],
      correct: 1,
      explanation: "A full-size piano has 88 keys - 52 white keys and 36 black keys.",
    },
    {
      question: "What is the highest female singing voice called?",
      options: ["Alto", "Soprano", "Tenor", "Bass"],
      correct: 1,
      explanation: "Soprano is the highest female singing voice, typically ranging from middle C to high C.",
    },
    {
      question: "How many beats are in a measure of 4/4 time?",
      options: ["2", "3", "4", "8"],
      correct: 2,
      explanation: "In 4/4 time signature, there are 4 quarter-note beats per measure.",
    },
    {
      question: "What instrument family does the trumpet belong to?",
      options: ["Woodwind", "Brass", "Percussion", "String"],
      correct: 1,
      explanation:
        "The trumpet belongs to the brass family of instruments, along with trombone, tuba, and French horn.",
    },
    {
      question: "Who composed 'The Four Seasons'?",
      options: ["Mozart", "Beethoven", "Vivaldi", "Bach"],
      correct: 2,
      explanation:
        "Antonio Vivaldi composed 'The Four Seasons', a set of four violin concertos representing each season.",
    },
    {
      question: "What does 'allegro' mean in music?",
      options: ["Very slow", "Slow", "Fast", "Very fast"],
      correct: 2,
      explanation: "'Allegro' is an Italian term meaning 'fast' or 'lively' in musical tempo markings.",
    },
    {
      question: "How many lines are on a musical staff?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "A musical staff has 5 horizontal lines where notes are placed to indicate pitch.",
    },
    {
      question: "What is the lowest male singing voice called?",
      options: ["Tenor", "Baritone", "Bass", "Alto"],
      correct: 2,
      explanation: "Bass is the lowest male singing voice, typically ranging from E2 to E4.",
    },
  ],
  "Physical Education": [
    {
      question: "How many players are on a basketball team on the court at one time?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation:
        "Each basketball team has 5 players on the court at one time: point guard, shooting guard, small forward, power forward, and center.",
    },
    {
      question: "In soccer, what body part can't touch the ball (except for goalkeepers)?",
      options: ["Feet", "Head", "Chest", "Hands"],
      correct: 3,
      explanation:
        "In soccer, players cannot use their hands or arms to touch the ball, except for goalkeepers in their penalty area.",
    },
    {
      question: "How many points is a touchdown worth in American football?",
      options: ["3", "6", "7", "8"],
      correct: 1,
      explanation: "A touchdown is worth 6 points. Teams can then attempt a conversion for 1 or 2 additional points.",
    },
    {
      question: "What is the maximum score possible in ten-pin bowling?",
      options: ["200", "250", "300", "350"],
      correct: 2,
      explanation: "A perfect game in ten-pin bowling scores 300 points, achieved by rolling 12 strikes in a row.",
    },
    {
      question: "How many bases are there in baseball?",
      options: ["3", "4", "5", "6"],
      correct: 1,
      explanation: "Baseball has 4 bases: first base, second base, third base, and home plate.",
    },
    {
      question: "What is the term for scoring in soccer?",
      options: ["Point", "Goal", "Run", "Basket"],
      correct: 1,
      explanation: "In soccer, scoring is called a 'goal' when the ball completely crosses the goal line.",
    },
    {
      question: "How long is a marathon race?",
      options: ["24.2 miles", "25.2 miles", "26.2 miles", "27.2 miles"],
      correct: 2,
      explanation: "A marathon is 26.2 miles (42.195 kilometers) long.",
    },
    {
      question: "In tennis, what is the score called when both players have 40 points?",
      options: ["Match point", "Set point", "Deuce", "Advantage"],
      correct: 2,
      explanation: "When both players have 40 points in tennis, the score is called 'deuce'.",
    },
    {
      question: "How many players are on a volleyball team on the court?",
      options: ["5", "6", "7", "8"],
      correct: 1,
      explanation: "Each volleyball team has 6 players on the court at one time, arranged in two rows of three.",
    },
    {
      question: "What is the term for a hole-in-one in golf?",
      options: ["Eagle", "Birdie", "Ace", "Albatross"],
      correct: 2,
      explanation: "A hole-in-one in golf is called an 'ace' - getting the ball in the hole with just one stroke.",
    },
  ],
  Technology: [
    {
      question: "What does 'HTML' stand for?",
      options: [
        "High Tech Modern Language",
        "HyperText Markup Language",
        "Home Tool Markup Language",
        "Hyperlink and Text Markup Language",
      ],
      correct: 1,
      explanation: "HTML stands for HyperText Markup Language, which is used to create web pages.",
    },
    {
      question: "What does 'CPU' stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Unit",
        "Computer Processing Unit",
      ],
      correct: 0,
      explanation:
        "CPU stands for Central Processing Unit, which is the 'brain' of the computer that processes instructions.",
    },
    {
      question: "What is the most popular programming language for web development?",
      options: ["Python", "Java", "JavaScript", "C++"],
      correct: 2,
      explanation:
        "JavaScript is the most popular programming language for web development, used for both front-end and back-end.",
    },
    {
      question: "What does 'URL' stand for?",
      options: [
        "Universal Resource Locator",
        "Uniform Resource Locator",
        "Universal Reference Link",
        "Uniform Reference Locator",
      ],
      correct: 1,
      explanation:
        "URL stands for Uniform Resource Locator, which is the address of a web page or resource on the internet.",
    },
    {
      question: "What is the binary representation of the decimal number 8?",
      options: ["1000", "1001", "1010", "1100"],
      correct: 0,
      explanation: "The decimal number 8 is represented as 1000 in binary (8 = 1×8 + 0×4 + 0×2 + 0×1).",
    },
    {
      question: "What does 'RAM' stand for?",
      options: ["Read Access Memory", "Random Access Memory", "Rapid Access Memory", "Real Access Memory"],
      correct: 1,
      explanation:
        "RAM stands for Random Access Memory, which is the computer's short-term memory for running programs.",
    },
    {
      question: "Which company created the iPhone?",
      options: ["Google", "Microsoft", "Apple", "Samsung"],
      correct: 2,
      explanation: "Apple created the iPhone, first released in 2007.",
    },
    {
      question: "What is the most widely used operating system for smartphones?",
      options: ["iOS", "Android", "Windows", "Linux"],
      correct: 1,
      explanation: "Android is the most widely used operating system for smartphones globally.",
    },
    {
      question: "What does 'Wi-Fi' stand for?",
      options: ["Wireless Fidelity", "Wide Fidelity", "Wireless Frequency", "It doesn't stand for anything"],
      correct: 3,
      explanation:
        "Wi-Fi doesn't actually stand for anything - it's a trademarked name, though many people think it means 'Wireless Fidelity'.",
    },
    {
      question: "What is the main function of a router?",
      options: ["Store data", "Process information", "Connect networks", "Display images"],
      correct: 2,
      explanation: "A router's main function is to connect different networks and direct data traffic between them.",
    },
  ],
  Health: [
    {
      question: "How many hours of sleep do teenagers typically need per night?",
      options: ["6-7 hours", "7-8 hours", "8-10 hours", "10-12 hours"],
      correct: 2,
      explanation: "Teenagers typically need 8-10 hours of sleep per night for optimal health and development.",
    },
    {
      question: "What is the recommended amount of daily physical activity for teens?",
      options: ["30 minutes", "45 minutes", "60 minutes", "90 minutes"],
      correct: 2,
      explanation: "The CDC recommends that teens get at least 60 minutes of physical activity daily.",
    },
    {
      question: "Which nutrient is the body's main source of energy?",
      options: ["Proteins", "Fats", "Carbohydrates", "Vitamins"],
      correct: 2,
      explanation: "Carbohydrates are the body's main and preferred source of energy.",
    },
    {
      question: "What is the normal resting heart rate for teenagers?",
      options: ["50-70 bpm", "60-100 bpm", "80-120 bpm", "100-140 bpm"],
      correct: 1,
      explanation: "A normal resting heart rate for teenagers is typically 60-100 beats per minute.",
    },
    {
      question: "Which vitamin is produced when skin is exposed to sunlight?",
      options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E"],
      correct: 2,
      explanation: "Vitamin D is produced in the skin when it's exposed to UVB rays from sunlight.",
    },
    {
      question: "What is the most important meal of the day?",
      options: ["Breakfast", "Lunch", "Dinner", "All meals are equally important"],
      correct: 3,
      explanation:
        "While breakfast is often called the most important meal, all meals are important for maintaining steady energy and nutrition throughout the day.",
    },
    {
      question: "How much water should teenagers drink daily?",
      options: ["4-6 cups", "6-8 cups", "8-10 cups", "10-12 cups"],
      correct: 2,
      explanation: "Teenagers should aim to drink 8-10 cups (64-80 ounces) of water daily, more if they're active.",
    },
    {
      question: "What is the leading cause of preventable death worldwide?",
      options: ["Poor diet", "Lack of exercise", "Tobacco use", "Alcohol abuse"],
      correct: 2,
      explanation:
        "Tobacco use is the leading cause of preventable death worldwide, causing millions of deaths annually.",
    },
    {
      question: "Which food group should make up the largest portion of your daily diet?",
      options: ["Proteins", "Dairy", "Fruits and vegetables", "Grains"],
      correct: 2,
      explanation:
        "Fruits and vegetables should make up the largest portion of your daily diet, ideally half your plate at each meal.",
    },
    {
      question: "What is the recommended limit for daily screen time for teenagers?",
      options: ["1 hour", "2 hours", "3 hours", "No specific limit"],
      correct: 1,
      explanation:
        "The American Academy of Pediatrics recommends limiting recreational screen time to 2 hours per day for teenagers.",
    },
  ],
}

const subjects = [
  {
    name: "English",
    description: "Literature analysis, essay writing, and advanced grammar",
    lessons: 65,
    duration: "45 min",
    difficulty: "Intermediate",
    icon: BookOpen,
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Math",
    description: "Algebra basics, geometry, and statistical concepts",
    lessons: 60,
    duration: "50 min",
    difficulty: "Intermediate",
    icon: Star,
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Science",
    description: "Biology, chemistry, physics, and scientific inquiry",
    lessons: 55,
    duration: "50 min",
    difficulty: "Intermediate",
    icon: Play,
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Social Studies",
    description: "World history, geography, and government systems",
    lessons: 45,
    duration: "45 min",
    difficulty: "Intermediate",
    icon: Users,
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "World Languages",
    description: "Spanish, French, or other language fundamentals",
    lessons: 40,
    duration: "40 min",
    difficulty: "Intermediate",
    icon: Globe,
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    name: "Art",
    description: "Advanced techniques, art criticism, and portfolio development",
    lessons: 30,
    duration: "55 min",
    difficulty: "Intermediate",
    icon: Star,
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Music",
    description: "Music composition, performance, and music technology",
    lessons: 28,
    duration: "45 min",
    difficulty: "Intermediate",
    icon: Play,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Physical Education",
    description: "Advanced sports, fitness planning, and health education",
    lessons: 25,
    duration: "55 min",
    difficulty: "Intermediate",
    icon: Users,
    color: "bg-red-100 text-red-700",
  },
  {
    name: "Technology",
    description: "Programming, web design, and digital media creation",
    lessons: 22,
    duration: "45 min",
    difficulty: "Intermediate",
    icon: Laptop,
    color: "bg-teal-100 text-teal-700",
  },
  {
    name: "Health",
    description: "Personal health, nutrition, and wellness strategies",
    lessons: 20,
    duration: "40 min",
    difficulty: "Intermediate",
    icon: Heart,
    color: "bg-emerald-100 text-emerald-700",
  },
]

export default function Grade68Page() {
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
                className="bg-purple-500 h-2 rounded-full transition-all duration-300"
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
      <section className="bg-gradient-to-r from-purple-400 to-purple-600 text-white py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">Grades 6-8</h1>
            <p className="text-xl mb-2 opacity-90">Ages 11-14</p>
            <p className="text-lg opacity-80 mb-6">
              Middle school comprehensive curriculum with specialized subjects, critical thinking development, and
              preparation for high school academics.
            </p>
            <div className="flex items-center gap-4">
              <Badge className="bg-white/20 text-white border-white/30">10 Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30">390 Total Lessons</Badge>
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
              Comprehensive middle school curriculum designed to challenge students and prepare them for advanced
              academic work.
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
                      className="w-full bg-gradient-to-r from-purple-400 to-purple-600 text-white hover:opacity-90"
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
