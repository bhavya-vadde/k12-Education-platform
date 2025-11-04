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
      question: "Which literary device is used in 'The wind whispered through the trees'?",
      options: ["Metaphor", "Personification", "Simile", "Alliteration"],
      correct: 1,
      explanation: "Personification gives human qualities (whispering) to non-human things (wind).",
    },
    {
      question: "What is the main theme of Shakespeare's 'Hamlet'?",
      options: ["Love", "Revenge", "Nature", "Friendship"],
      correct: 1,
      explanation: "Hamlet's central theme revolves around revenge, as the prince seeks to avenge his father's murder.",
    },
    {
      question: "Which sentence uses correct parallel structure?",
      options: [
        "She likes reading, writing, and to paint",
        "She likes reading, writing, and painting",
        "She likes to read, writing, and painting",
        "She likes reading, to write, and painting",
      ],
      correct: 1,
      explanation:
        "Parallel structure requires consistent grammatical forms: 'reading, writing, and painting' are all gerunds.",
    },
    {
      question: "What is a thesis statement?",
      options: [
        "The conclusion of an essay",
        "A question posed in the introduction",
        "The main argument of an essay",
        "Supporting evidence",
      ],
      correct: 2,
      explanation:
        "A thesis statement presents the main argument or central claim that the essay will support and develop.",
    },
    {
      question: "Which punctuation mark is used to introduce a list?",
      options: ["Semicolon", "Comma", "Colon", "Dash"],
      correct: 2,
      explanation: "A colon (:) is used to introduce a list, explanation, or quotation.",
    },
    {
      question: "What is the difference between 'affect' and 'effect'?",
      options: [
        "They mean the same thing",
        "Affect is a noun, effect is a verb",
        "Affect is a verb, effect is a noun",
        "There is no difference",
      ],
      correct: 2,
      explanation:
        "Affect is typically a verb meaning 'to influence,' while effect is typically a noun meaning 'a result.'",
    },
    {
      question: "Which rhetorical appeal uses logic and reasoning?",
      options: ["Ethos", "Pathos", "Logos", "Kairos"],
      correct: 2,
      explanation: "Logos appeals to logic and reasoning through facts, statistics, and logical arguments.",
    },
    {
      question: "What is the climax of a story?",
      options: [
        "The introduction of characters",
        "The turning point or highest tension",
        "The resolution of conflicts",
        "The setting description",
      ],
      correct: 1,
      explanation:
        "The climax is the turning point of the story where tension reaches its peak and the main conflict comes to a head.",
    },
    {
      question: "Which citation style is commonly used in English literature papers?",
      options: ["APA", "MLA", "Chicago", "IEEE"],
      correct: 1,
      explanation:
        "MLA (Modern Language Association) style is the standard citation format for English and literature papers.",
    },
    {
      question: "What is dramatic irony?",
      options: [
        "When the audience knows something characters don't",
        "When a character says the opposite of what they mean",
        "When events turn out differently than expected",
        "When characters speak directly to the audience",
      ],
      correct: 0,
      explanation:
        "Dramatic irony occurs when the audience knows information that the characters in the story do not know.",
    },
  ],
  Math: [
    {
      question: "What is the derivative of x²?",
      options: ["x", "2x", "x²", "2"],
      correct: 1,
      explanation: "Using the power rule, the derivative of x² is 2x¹ = 2x.",
    },
    {
      question: "What is the quadratic formula?",
      options: [
        "x = -b ± √(b² - 4ac) / 2a",
        "x = b ± √(b² + 4ac) / 2a",
        "x = -b ± √(b² + 4ac) / 2a",
        "x = b ± √(b² - 4ac) / 2a",
      ],
      correct: 0,
      explanation: "The quadratic formula is x = (-b ± √(b² - 4ac)) / 2a for equations in the form ax² + bx + c = 0.",
    },
    {
      question: "What is the limit of (sin x)/x as x approaches 0?",
      options: ["0", "1", "∞", "undefined"],
      correct: 1,
      explanation: "This is a fundamental limit in calculus: lim(x→0) (sin x)/x = 1.",
    },
    {
      question: "What is the area of a circle with radius r?",
      options: ["2πr", "πr²", "πr", "2πr²"],
      correct: 1,
      explanation: "The area of a circle is π times the radius squared: A = πr².",
    },
    {
      question: "What is log₁₀(100)?",
      options: ["1", "2", "10", "100"],
      correct: 1,
      explanation: "log₁₀(100) = 2 because 10² = 100.",
    },
    {
      question: "What is the slope of a line perpendicular to y = 2x + 3?",
      options: ["2", "-2", "1/2", "-1/2"],
      correct: 3,
      explanation:
        "Perpendicular lines have slopes that are negative reciprocals. The negative reciprocal of 2 is -1/2.",
    },
    {
      question: "What is the sum of an infinite geometric series with first term a and ratio r (|r| < 1)?",
      options: ["a/(1-r)", "a(1-r)", "ar/(1-r)", "a/(1+r)"],
      correct: 0,
      explanation: "The sum of an infinite geometric series is a/(1-r) when |r| < 1.",
    },
    {
      question: "What is the integral of 1/x?",
      options: ["ln|x| + C", "x²/2 + C", "1/x² + C", "x + C"],
      correct: 0,
      explanation: "The integral of 1/x is ln|x| + C, where C is the constant of integration.",
    },
    {
      question: "What is the discriminant of ax² + bx + c = 0?",
      options: ["b² - 4ac", "b² + 4ac", "-b² + 4ac", "4ac - b²"],
      correct: 0,
      explanation: "The discriminant is b² - 4ac, which determines the nature of the roots of a quadratic equation.",
    },
    {
      question: "What is sin(π/2)?",
      options: ["0", "1", "-1", "1/2"],
      correct: 1,
      explanation: "sin(π/2) = sin(90°) = 1.",
    },
  ],
  Science: [
    {
      question: "What is the speed of light in a vacuum?",
      options: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10¹⁰ m/s", "3 × 10⁴ m/s"],
      correct: 0,
      explanation: "The speed of light in a vacuum is approximately 3 × 10⁸ meters per second.",
    },
    {
      question: "What is the chemical formula for glucose?",
      options: ["C₆H₁₂O₆", "C₆H₆O₆", "C₁₂H₂₂O₁₁", "C₂H₆O"],
      correct: 0,
      explanation: "Glucose has the molecular formula C₆H₁₂O₆.",
    },
    {
      question: "What is Newton's second law of motion?",
      options: ["F = ma", "E = mc²", "v = at", "P = mv"],
      correct: 0,
      explanation: "Newton's second law states that Force equals mass times acceleration: F = ma.",
    },
    {
      question: "What is the pH of pure water at 25°C?",
      options: ["6", "7", "8", "9"],
      correct: 1,
      explanation: "Pure water has a pH of 7 at 25°C, making it neutral (neither acidic nor basic).",
    },
    {
      question: "What is the powerhouse of the cell?",
      options: ["Nucleus", "Ribosome", "Mitochondria", "Endoplasmic reticulum"],
      correct: 2,
      explanation:
        "Mitochondria are called the powerhouse of the cell because they produce ATP, the cell's energy currency.",
    },
    {
      question: "What is the atomic number of carbon?",
      options: ["4", "6", "8", "12"],
      correct: 1,
      explanation: "Carbon has an atomic number of 6, meaning it has 6 protons in its nucleus.",
    },
    {
      question: "What is the process by which plants make their own food?",
      options: ["Respiration", "Photosynthesis", "Transpiration", "Fermentation"],
      correct: 1,
      explanation:
        "Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to make glucose and oxygen.",
    },
    {
      question: "What is the unit of electric current?",
      options: ["Volt", "Ohm", "Ampere", "Watt"],
      correct: 2,
      explanation: "The ampere (A) is the unit of electric current, measuring the flow of electric charge.",
    },
    {
      question: "What is the most abundant gas in Earth's atmosphere?",
      options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"],
      correct: 2,
      explanation: "Nitrogen makes up about 78% of Earth's atmosphere, making it the most abundant gas.",
    },
    {
      question: "What is the half-life of carbon-14?",
      options: ["5,730 years", "1,000 years", "10,000 years", "100,000 years"],
      correct: 0,
      explanation:
        "Carbon-14 has a half-life of approximately 5,730 years, making it useful for dating organic materials.",
    },
  ],
  "Social Studies": [
    {
      question: "When was the Declaration of Independence signed?",
      options: ["1775", "1776", "1777", "1778"],
      correct: 1,
      explanation: "The Declaration of Independence was signed on July 4, 1776.",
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
      question: "What caused World War I to begin?",
      options: [
        "Pearl Harbor attack",
        "Assassination of Archduke Franz Ferdinand",
        "German invasion of Poland",
        "Sinking of the Lusitania",
      ],
      correct: 1,
      explanation: "WWI began after the assassination of Archduke Franz Ferdinand of Austria-Hungary in 1914.",
    },
    {
      question: "What is the Bill of Rights?",
      options: [
        "The Constitution",
        "The first 10 amendments to the Constitution",
        "Laws passed by Congress",
        "The Preamble",
      ],
      correct: 1,
      explanation:
        "The Bill of Rights consists of the first 10 amendments to the U.S. Constitution, protecting individual freedoms.",
    },
    {
      question: "What was the Cold War?",
      options: [
        "A war fought in winter",
        "A period of tension between the US and Soviet Union",
        "A civil war",
        "A trade war",
      ],
      correct: 1,
      explanation:
        "The Cold War was a period of political tension and rivalry between the United States and Soviet Union from 1947-1991.",
    },
    {
      question: "What is capitalism?",
      options: [
        "Government ownership of all property",
        "Private ownership of businesses and property",
        "Equal distribution of wealth",
        "No private property allowed",
      ],
      correct: 1,
      explanation:
        "Capitalism is an economic system based on private ownership of businesses and property, with free market competition.",
    },
    {
      question: "What was the Great Depression?",
      options: [
        "A war in the 1930s",
        "A severe economic downturn in the 1930s",
        "A political movement",
        "A natural disaster",
      ],
      correct: 1,
      explanation:
        "The Great Depression was a severe worldwide economic downturn that lasted from 1929 to the late 1930s.",
    },
    {
      question: "What is the Electoral College?",
      options: ["A university", "The system used to elect the President", "A group of advisors", "The Supreme Court"],
      correct: 1,
      explanation:
        "The Electoral College is the system used to elect the U.S. President, with each state having a certain number of electoral votes.",
    },
    {
      question: "What was the Civil Rights Movement?",
      options: [
        "A war between states",
        "A struggle for equal rights for African Americans",
        "A labor movement",
        "A women's rights movement",
      ],
      correct: 1,
      explanation:
        "The Civil Rights Movement was a struggle for social justice to end racial discrimination and gain equal rights for African Americans.",
    },
    {
      question: "What is federalism?",
      options: [
        "Rule by one person",
        "Division of power between national and state governments",
        "Direct democracy",
        "Military rule",
      ],
      correct: 1,
      explanation:
        "Federalism is the division of power between the national (federal) government and state governments.",
    },
  ],
  "World Languages": [
    {
      question: "What does 'Bonjour' mean in French?",
      options: ["Goodbye", "Hello", "Thank you", "Please"],
      correct: 1,
      explanation: "'Bonjour' is French for 'Hello' or 'Good day.'",
    },
    {
      question: "How do you say 'Thank you' in Spanish?",
      options: ["Por favor", "De nada", "Gracias", "Hola"],
      correct: 2,
      explanation: "'Gracias' means 'Thank you' in Spanish.",
    },
    {
      question: "What is the German word for 'house'?",
      options: ["Haus", "Auto", "Buch", "Wasser"],
      correct: 0,
      explanation: "'Haus' is the German word for 'house.'",
    },
    {
      question: "How do you say 'I love you' in Italian?",
      options: ["Ti amo", "Ciao", "Grazie", "Prego"],
      correct: 0,
      explanation: "'Ti amo' means 'I love you' in Italian.",
    },
    {
      question: "What does 'Arigato' mean in Japanese?",
      options: ["Hello", "Goodbye", "Thank you", "Excuse me"],
      correct: 2,
      explanation: "'Arigato' means 'Thank you' in Japanese.",
    },
    {
      question: "How do you say 'Good morning' in Portuguese?",
      options: ["Boa tarde", "Boa noite", "Bom dia", "Tchau"],
      correct: 2,
      explanation: "'Bom dia' means 'Good morning' in Portuguese.",
    },
    {
      question: "What is the Russian word for 'yes'?",
      options: ["Nyet", "Da", "Spasibo", "Privyet"],
      correct: 1,
      explanation: "'Da' means 'yes' in Russian.",
    },
    {
      question: "How do you say 'Water' in Mandarin Chinese?",
      options: ["Shui", "Huo", "Tu", "Mu"],
      correct: 0,
      explanation: "'Shui' (水) means 'water' in Mandarin Chinese.",
    },
    {
      question: "What does 'Shukran' mean in Arabic?",
      options: ["Hello", "Thank you", "Goodbye", "Please"],
      correct: 1,
      explanation: "'Shukran' means 'Thank you' in Arabic.",
    },
    {
      question: "How do you say 'Friend' in Korean?",
      options: ["Chingu", "Sarang", "Annyeong", "Kamsahamnida"],
      correct: 0,
      explanation: "'Chingu' means 'friend' in Korean.",
    },
  ],
  Art: [
    {
      question: "Who painted the Mona Lisa?",
      options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
      correct: 1,
      explanation: "Leonardo da Vinci painted the Mona Lisa between 1503-1519.",
    },
    {
      question: "What art movement was Pablo Picasso associated with?",
      options: ["Impressionism", "Cubism", "Surrealism", "Realism"],
      correct: 1,
      explanation: "Pablo Picasso was a co-founder of the Cubism movement in art.",
    },
    {
      question: "What is the complementary color of red?",
      options: ["Blue", "Yellow", "Green", "Orange"],
      correct: 2,
      explanation: "Green is the complementary color of red on the color wheel.",
    },
    {
      question: "What technique involves applying paint thickly to create texture?",
      options: ["Glazing", "Impasto", "Scumbling", "Blending"],
      correct: 1,
      explanation: "Impasto is a technique where paint is applied thickly to create visible texture and brushstrokes.",
    },
    {
      question: "Who sculpted 'The Thinker'?",
      options: ["Auguste Rodin", "Michelangelo", "Donatello", "Bernini"],
      correct: 0,
      explanation: "Auguste Rodin sculpted 'The Thinker' in 1904.",
    },
    {
      question: "What is chiaroscuro?",
      options: [
        "A type of paint",
        "The contrast between light and dark",
        "A painting technique using dots",
        "A style of sculpture",
      ],
      correct: 1,
      explanation:
        "Chiaroscuro is the dramatic contrast between light and dark in art, often used to create depth and drama.",
    },
    {
      question: "Which art period came after the Renaissance?",
      options: ["Medieval", "Baroque", "Gothic", "Romantic"],
      correct: 1,
      explanation: "The Baroque period (1600-1750) came after the Renaissance period.",
    },
    {
      question: "What is a fresco?",
      options: ["A type of sculpture", "Painting on wet plaster", "A drawing technique", "A type of pottery"],
      correct: 1,
      explanation:
        "A fresco is a painting technique where pigments are applied to wet plaster, becoming part of the wall.",
    },
    {
      question: "Who painted 'Starry Night'?",
      options: ["Claude Monet", "Vincent van Gogh", "Paul Cézanne", "Edgar Degas"],
      correct: 1,
      explanation: "Vincent van Gogh painted 'The Starry Night' in 1889.",
    },
    {
      question: "What is the golden ratio approximately equal to?",
      options: ["1.414", "1.618", "2.718", "3.142"],
      correct: 1,
      explanation:
        "The golden ratio is approximately 1.618, often used in art and architecture for pleasing proportions.",
    },
  ],
  Music: [
    {
      question: "How many lines are in a musical staff?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "A musical staff has 5 lines and 4 spaces where notes are placed.",
    },
    {
      question: "What is the time signature 4/4 called?",
      options: ["Cut time", "Common time", "Waltz time", "March time"],
      correct: 1,
      explanation: "4/4 time signature is called 'common time' because it's the most frequently used time signature.",
    },
    {
      question: "Who composed 'The Four Seasons'?",
      options: ["Bach", "Mozart", "Vivaldi", "Beethoven"],
      correct: 2,
      explanation: "Antonio Vivaldi composed 'The Four Seasons' concertos in 1725.",
    },
    {
      question: "What is the highest female voice type?",
      options: ["Alto", "Soprano", "Mezzo-soprano", "Contralto"],
      correct: 1,
      explanation: "Soprano is the highest female voice type in classical music.",
    },
    {
      question: "How many keys are on a full-size piano?",
      options: ["76", "88", "96", "104"],
      correct: 1,
      explanation: "A full-size piano has 88 keys (52 white keys and 36 black keys).",
    },
    {
      question: "What does 'forte' mean in music?",
      options: ["Soft", "Loud", "Fast", "Slow"],
      correct: 1,
      explanation: "'Forte' (f) is a dynamic marking that means to play loudly.",
    },
    {
      question: "What is a chord with three notes called?",
      options: ["Dyad", "Triad", "Tetrad", "Pentad"],
      correct: 1,
      explanation: "A triad is a chord consisting of three notes, typically the root, third, and fifth.",
    },
    {
      question: "Who composed 'Moonlight Sonata'?",
      options: ["Mozart", "Bach", "Beethoven", "Chopin"],
      correct: 2,
      explanation: "Ludwig van Beethoven composed the 'Moonlight Sonata' (Piano Sonata No. 14) in 1801.",
    },
    {
      question: "What is the distance between two identical notes called?",
      options: ["Scale", "Interval", "Octave", "Chord"],
      correct: 2,
      explanation:
        "An octave is the distance between two identical notes, with one being twice the frequency of the other.",
    },
    {
      question: "What instrument family does the trumpet belong to?",
      options: ["Woodwind", "Brass", "Percussion", "String"],
      correct: 1,
      explanation: "The trumpet belongs to the brass family of instruments.",
    },
  ],
  "Physical Education": [
    {
      question: "What is the maximum heart rate formula?",
      options: ["220 - age", "200 - age", "180 + age", "240 - age"],
      correct: 0,
      explanation: "The maximum heart rate is estimated using the formula: 220 minus your age.",
    },
    {
      question: "How many players are on a volleyball team on the court?",
      options: ["5", "6", "7", "8"],
      correct: 1,
      explanation: "A volleyball team has 6 players on the court at one time.",
    },
    {
      question: "What is the recommended amount of daily physical activity for teens?",
      options: ["30 minutes", "45 minutes", "60 minutes", "90 minutes"],
      correct: 2,
      explanation: "The CDC recommends at least 60 minutes of physical activity daily for teenagers.",
    },
    {
      question: "What does BMI stand for?",
      options: ["Body Mass Index", "Basic Metabolic Index", "Body Muscle Index", "Basal Metabolic Indicator"],
      correct: 0,
      explanation: "BMI stands for Body Mass Index, a measure of body fat based on height and weight.",
    },
    {
      question: "What are the five components of physical fitness?",
      options: [
        "Strength, speed, agility, balance, coordination",
        "Cardio, strength, flexibility, body composition, muscular endurance",
        "Running, jumping, throwing, catching, kicking",
        "Power, speed, reaction time, balance, accuracy",
      ],
      correct: 1,
      explanation:
        "The five components are cardiovascular endurance, muscular strength, muscular endurance, flexibility, and body composition.",
    },
    {
      question: "What is the proper way to lift weights safely?",
      options: [
        "Lift with your back",
        "Hold your breath",
        "Use proper form and controlled movements",
        "Lift as fast as possible",
      ],
      correct: 2,
      explanation:
        "Safe weight lifting requires proper form, controlled movements, and appropriate breathing techniques.",
    },
    {
      question: "What is anaerobic exercise?",
      options: ["Exercise with oxygen", "Exercise without oxygen", "Low-intensity exercise", "Stretching exercises"],
      correct: 1,
      explanation: "Anaerobic exercise is high-intensity activity that doesn't rely on oxygen for energy production.",
    },
    {
      question: "How many calories does one pound of fat equal?",
      options: ["2,500", "3,000", "3,500", "4,000"],
      correct: 2,
      explanation: "One pound of fat equals approximately 3,500 calories.",
    },
    {
      question: "What is the FITT principle?",
      options: [
        "Frequency, Intensity, Time, Type",
        "Fitness, Interval, Training, Technique",
        "Form, Intensity, Timing, Technique",
        "Function, Integration, Time, Type",
      ],
      correct: 0,
      explanation:
        "FITT stands for Frequency, Intensity, Time, and Type - the four components of exercise prescription.",
    },
    {
      question: "What is the target heart rate zone for moderate exercise?",
      options: ["50-60% of max HR", "60-70% of max HR", "70-85% of max HR", "85-95% of max HR"],
      correct: 1,
      explanation: "The target heart rate zone for moderate exercise is typically 60-70% of maximum heart rate.",
    },
  ],
  "AP Courses": [
    {
      question: "What does AP stand for?",
      options: ["Academic Program", "Advanced Placement", "Applied Physics", "Academic Preparation"],
      correct: 1,
      explanation: "AP stands for Advanced Placement, college-level courses offered in high school.",
    },
    {
      question: "What is the highest score on an AP exam?",
      options: ["4", "5", "100", "800"],
      correct: 1,
      explanation: "AP exams are scored on a scale of 1-5, with 5 being the highest score.",
    },
    {
      question: "Which AP science course covers mechanics and electricity?",
      options: ["AP Biology", "AP Chemistry", "AP Physics", "AP Environmental Science"],
      correct: 2,
      explanation: "AP Physics courses cover mechanics, electricity, magnetism, and other physics topics.",
    },
    {
      question: "What score is typically needed for college credit?",
      options: ["2", "3", "4", "5"],
      correct: 1,
      explanation: "Most colleges accept a score of 3 or higher for college credit, though some require 4 or 5.",
    },
    {
      question: "When are AP exams typically taken?",
      options: ["September", "January", "May", "August"],
      correct: 2,
      explanation: "AP exams are administered annually in May.",
    },
    {
      question: "What is the AP Capstone program?",
      options: [
        "A single AP course",
        "A two-year program with AP Seminar and AP Research",
        "An online AP program",
        "A summer AP program",
      ],
      correct: 1,
      explanation: "AP Capstone is a two-year program consisting of AP Seminar and AP Research courses.",
    },
    {
      question: "Which AP course focuses on American government and politics?",
      options: ["AP World History", "AP U.S. History", "AP Government", "AP Economics"],
      correct: 2,
      explanation: "AP Government and Politics: United States focuses on American political systems and processes.",
    },
    {
      question: "What is the format of most AP exams?",
      options: ["All multiple choice", "All essays", "Multiple choice and free response", "Oral presentations"],
      correct: 2,
      explanation: "Most AP exams consist of both multiple-choice questions and free-response (essay) sections.",
    },
    {
      question: "Which AP math course is typically taken first?",
      options: ["AP Calculus BC", "AP Statistics", "AP Calculus AB", "AP Precalculus"],
      correct: 3,
      explanation: "AP Precalculus is designed as a foundation course before AP Calculus AB or BC.",
    },
    {
      question: "What is the College Board?",
      options: [
        "A college admissions office",
        "The organization that administers AP exams",
        "A student organization",
        "A government agency",
      ],
      correct: 1,
      explanation:
        "The College Board is the nonprofit organization that develops and administers AP exams and other standardized tests.",
    },
  ],
  "College Prep": [
    {
      question: "What does SAT stand for?",
      options: [
        "Scholastic Aptitude Test",
        "Student Assessment Test",
        "Standardized Achievement Test",
        "It doesn't stand for anything specific",
      ],
      correct: 3,
      explanation: "The SAT originally stood for Scholastic Aptitude Test, but now it's just called the SAT.",
    },
    {
      question: "What is the maximum score on the SAT?",
      options: ["1200", "1400", "1600", "2400"],
      correct: 2,
      explanation:
        "The current SAT has a maximum score of 1600 (800 for Math, 800 for Evidence-Based Reading and Writing).",
    },
    {
      question: "What does GPA stand for?",
      options: [
        "Grade Point Average",
        "General Performance Assessment",
        "Graduation Preparation Average",
        "Global Performance Analysis",
      ],
      correct: 0,
      explanation: "GPA stands for Grade Point Average, a measure of academic performance.",
    },
    {
      question: "What is the FAFSA?",
      options: [
        "A college entrance exam",
        "Free Application for Federal Student Aid",
        "A scholarship program",
        "A college ranking system",
      ],
      correct: 1,
      explanation:
        "FAFSA is the Free Application for Federal Student Aid, used to determine financial aid eligibility.",
    },
    {
      question: "What is Early Decision in college admissions?",
      options: [
        "Applying early with no commitment",
        "A binding commitment to attend if accepted",
        "A scholarship application",
        "A summer program application",
      ],
      correct: 1,
      explanation: "Early Decision is a binding commitment - if accepted, the student must attend that college.",
    },
    {
      question: "What is the Common Application?",
      options: [
        "A standardized test",
        "A single application used by multiple colleges",
        "A financial aid form",
        "A scholarship database",
      ],
      correct: 1,
      explanation:
        "The Common Application is a single application that can be submitted to multiple participating colleges.",
    },
    {
      question: "What should be included in a college essay?",
      options: [
        "Only academic achievements",
        "Personal experiences and insights",
        "A list of extracurricular activities",
        "Career goals only",
      ],
      correct: 1,
      explanation:
        "College essays should showcase personal experiences, insights, and what makes you unique as a person.",
    },
    {
      question: "What is a letter of recommendation?",
      options: [
        "A letter you write about yourself",
        "A letter from a teacher or counselor supporting your application",
        "A financial aid document",
        "A transcript",
      ],
      correct: 1,
      explanation:
        "A letter of recommendation is written by teachers, counselors, or others who can speak to your abilities and character.",
    },
    {
      question: "What is the difference between a major and a minor?",
      options: [
        "No difference",
        "Major is your main field of study, minor is secondary",
        "Minor is more important than major",
        "Major is for graduate school only",
      ],
      correct: 1,
      explanation:
        "A major is your primary field of study, while a minor is a secondary area of focus requiring fewer courses.",
    },
    {
      question: "When should you start preparing for college applications?",
      options: ["Senior year", "Junior year", "Sophomore year", "Freshman year"],
      correct: 1,
      explanation:
        "It's best to start serious college preparation during junior year, though planning can begin earlier.",
    },
  ],
}

const subjects = [
  {
    name: "English",
    description: "Advanced literature analysis, composition, and critical thinking",
    lessons: 65,
    duration: "50 min",
    difficulty: "Advanced",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Math",
    description: "Calculus, statistics, and advanced mathematical concepts",
    lessons: 70,
    duration: "50 min",
    difficulty: "Advanced",
    icon: Star,
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Science",
    description: "Advanced physics, chemistry, biology, and research methods",
    lessons: 60,
    duration: "55 min",
    difficulty: "Advanced",
    icon: Play,
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Social Studies",
    description: "Government, economics, and contemporary global issues",
    lessons: 55,
    duration: "50 min",
    difficulty: "Advanced",
    icon: Users,
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "World Languages",
    description: "Advanced language proficiency and cultural studies",
    lessons: 50,
    duration: "45 min",
    difficulty: "Advanced",
    icon: BookOpen,
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Art",
    description: "Advanced studio art, art history, and portfolio development",
    lessons: 40,
    duration: "60 min",
    difficulty: "Advanced",
    icon: Star,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Music",
    description: "Music theory, composition, and performance at advanced levels",
    lessons: 35,
    duration: "50 min",
    difficulty: "Advanced",
    icon: Play,
    color: "bg-teal-100 text-teal-700",
  },
  {
    name: "Physical Education",
    description: "Advanced fitness, sports science, and health education",
    lessons: 30,
    duration: "55 min",
    difficulty: "Advanced",
    icon: Users,
    color: "bg-red-100 text-red-700",
  },
  {
    name: "AP Courses",
    description: "College-level Advanced Placement courses and exam preparation",
    lessons: 75,
    duration: "60 min",
    difficulty: "College Level",
    icon: Star,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    name: "College Prep",
    description: "SAT/ACT prep, college applications, and career planning",
    lessons: 25,
    duration: "45 min",
    difficulty: "Advanced",
    icon: BookOpen,
    color: "bg-cyan-100 text-cyan-700",
  },
]

export default function Grade1112Page() {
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
                className="bg-red-500 h-2 rounded-full transition-all duration-300"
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
                      buttonClass += "bg-red-50 border-red-300 text-red-800"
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
                    className="bg-red-500 hover:bg-red-600 text-white px-8 py-2 font-medium"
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
                  <Button onClick={nextQuestion} className="bg-red-500 hover:bg-red-600 text-white">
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
      <section className="bg-gradient-to-r from-red-400 to-red-600 text-white py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">Grades 11-12</h1>
            <p className="text-xl mb-2 opacity-90">Ages 16-18</p>
            <p className="text-lg opacity-80 mb-6">
              Advanced placement and college preparation through rigorous coursework and comprehensive skill development
              for university readiness.
            </p>
            <div className="flex items-center gap-4">
              <Badge className="bg-white/20 text-white border-white/30">10 Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30">505 Total Lessons</Badge>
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
              Explore our comprehensive curriculum designed specifically for Grades 11-12 students with college-level
              content and advanced learning opportunities.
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
                      className="w-full bg-gradient-to-r from-red-400 to-red-600 text-white hover:opacity-90"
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
