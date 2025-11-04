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
    {
      question: "What is a metaphor?",
      options: ["A direct comparison", "An indirect comparison", "A rhyming pattern", "A story structure"],
      correct: 1,
      explanation: "A metaphor is an indirect comparison that doesn't use 'like' or 'as'.",
    },
    {
      question: "Who wrote 'Romeo and Juliet'?",
      options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "George Orwell"],
      correct: 1,
      explanation: "William Shakespeare wrote this famous tragedy in the 1590s.",
    },
    {
      question: "What is alliteration?",
      options: ["Repeated vowel sounds", "Repeated consonant sounds", "Rhyming words", "Similar meanings"],
      correct: 1,
      explanation: "Alliteration is the repetition of consonant sounds at the beginning of words.",
    },
    {
      question: "What type of text is a biography?",
      options: ["Fiction", "Non-fiction", "Poetry", "Drama"],
      correct: 1,
      explanation: "A biography is a non-fiction account of someone's life.",
    },
    {
      question: "What is the main purpose of persuasive writing?",
      options: ["To entertain", "To inform", "To convince", "To describe"],
      correct: 2,
      explanation: "Persuasive writing aims to convince the reader of a particular viewpoint.",
    },
    {
      question: "What is personification?",
      options: [
        "Comparing two things",
        "Giving human qualities to non-human things",
        "Exaggerating for effect",
        "Using the five senses",
      ],
      correct: 1,
      explanation: "Personification gives human characteristics to animals, objects, or ideas.",
    },
    {
      question: "What is the climax of a story?",
      options: ["The beginning", "The turning point", "The ending", "The setting"],
      correct: 1,
      explanation: "The climax is the turning point or most intense moment in a story.",
    },
    {
      question: "What is a simile?",
      options: [
        "An indirect comparison",
        "A direct comparison using 'like' or 'as'",
        "A repeated sound",
        "A type of rhyme",
      ],
      correct: 1,
      explanation: "A simile makes a direct comparison using 'like' or 'as'.",
    },
    {
      question: "What is the purpose of a conclusion?",
      options: ["To introduce new ideas", "To summarize main points", "To ask questions", "To provide examples"],
      correct: 1,
      explanation: "A conclusion summarizes the main points and provides closure.",
    },
    {
      question: "What is dramatic irony?",
      options: [
        "When characters are funny",
        "When the audience knows something characters don't",
        "When there's a twist ending",
        "When characters argue",
      ],
      correct: 1,
      explanation: "Dramatic irony occurs when the audience knows information that characters don't.",
    },
  ],
  Mathematics: [
    {
      question: "What is 3² + 4²?",
      options: ["25", "49", "14", "7"],
      correct: 0,
      explanation: "3² = 9 and 4² = 16, so 9 + 16 = 25.",
    },
    {
      question: "Solve: 2x + 5 = 13",
      options: ["x = 4", "x = 6", "x = 8", "x = 9"],
      correct: 0,
      explanation: "2x = 13 - 5 = 8, so x = 4.",
    },
    {
      question: "What is the area of a triangle with base 6cm and height 4cm?",
      options: ["10 cm²", "12 cm²", "24 cm²", "6 cm²"],
      correct: 1,
      explanation: "Area = ½ × base × height = ½ × 6 × 4 = 12 cm².",
    },
    {
      question: "What is 15% of 80?",
      options: ["10", "12", "15", "20"],
      correct: 1,
      explanation: "15% of 80 = 0.15 × 80 = 12.",
    },
    {
      question: "What is the circumference of a circle with radius 3cm? (π = 3.14)",
      options: ["9.42 cm", "18.84 cm", "28.26 cm", "6.28 cm"],
      correct: 1,
      explanation: "Circumference = 2πr = 2 × 3.14 × 3 = 18.84 cm.",
    },
    {
      question: "Solve: 3(x + 2) = 15",
      options: ["x = 3", "x = 4", "x = 5", "x = 6"],
      correct: 0,
      explanation: "3x + 6 = 15, so 3x = 9, therefore x = 3.",
    },
    {
      question: "What is the mean of 4, 6, 8, 10, 12?",
      options: ["6", "8", "10", "12"],
      correct: 1,
      explanation: "Mean = (4 + 6 + 8 + 10 + 12) ÷ 5 = 40 ÷ 5 = 8.",
    },
    { question: "What is 2⁴?", options: ["8", "16", "32", "64"], correct: 1, explanation: "2⁴ = 2 × 2 × 2 × 2 = 16." },
    {
      question: "What is the gradient of the line y = 3x + 2?",
      options: ["2", "3", "5", "1"],
      correct: 1,
      explanation: "In y = mx + c, the gradient is m, which is 3.",
    },
    {
      question: "What is the volume of a cube with side length 4cm?",
      options: ["16 cm³", "48 cm³", "64 cm³", "12 cm³"],
      correct: 2,
      explanation: "Volume = side³ = 4³ = 64 cm³.",
    },
  ],
  Science: [
    {
      question: "What is the chemical symbol for gold?",
      options: ["Go", "Gd", "Au", "Ag"],
      correct: 2,
      explanation: "Au comes from the Latin word 'aurum' meaning gold.",
    },
    {
      question: "What type of rock is formed by cooling magma?",
      options: ["Sedimentary", "Metamorphic", "Igneous", "Limestone"],
      correct: 2,
      explanation: "Igneous rocks form when magma or lava cools and solidifies.",
    },
    {
      question: "What is the powerhouse of the cell?",
      options: ["Nucleus", "Mitochondria", "Ribosome", "Cytoplasm"],
      correct: 1,
      explanation: "Mitochondria produce energy (ATP) for the cell.",
    },
    {
      question: "What is the speed of light?",
      options: ["300,000 km/s", "3,000,000 km/s", "30,000 km/s", "300,000,000 m/s"],
      correct: 3,
      explanation: "Light travels at approximately 300,000,000 meters per second in a vacuum.",
    },
    {
      question: "What gas do plants absorb during photosynthesis?",
      options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
      correct: 2,
      explanation: "Plants absorb carbon dioxide and release oxygen during photosynthesis.",
    },
    {
      question: "What is the pH of pure water?",
      options: ["6", "7", "8", "9"],
      correct: 1,
      explanation: "Pure water has a neutral pH of 7.",
    },
    {
      question: "What force keeps planets in orbit around the sun?",
      options: ["Magnetism", "Gravity", "Friction", "Centrifugal force"],
      correct: 1,
      explanation: "Gravity provides the centripetal force that keeps planets in orbit.",
    },
    {
      question: "What is the smallest unit of matter?",
      options: ["Molecule", "Atom", "Electron", "Proton"],
      correct: 1,
      explanation: "Atoms are the smallest units of matter that retain the properties of an element.",
    },
    {
      question: "What type of energy is stored in food?",
      options: ["Kinetic", "Potential", "Chemical", "Thermal"],
      correct: 2,
      explanation: "Food contains chemical energy stored in molecular bonds.",
    },
    {
      question: "What is the process by which water changes from liquid to gas?",
      options: ["Condensation", "Evaporation", "Precipitation", "Sublimation"],
      correct: 1,
      explanation: "Evaporation is the process where liquid water changes to water vapor.",
    },
  ],
  "Art & Design": [
    {
      question: "What are complementary colors?",
      options: [
        "Colors next to each other",
        "Colors opposite on the color wheel",
        "Primary colors only",
        "Black and white",
      ],
      correct: 1,
      explanation: "Complementary colors are opposite each other on the color wheel and create high contrast.",
    },
    {
      question: "Who painted 'The Starry Night'?",
      options: ["Pablo Picasso", "Vincent van Gogh", "Leonardo da Vinci", "Claude Monet"],
      correct: 1,
      explanation: "Vincent van Gogh painted 'The Starry Night' in 1889.",
    },
    {
      question: "What is chiaroscuro?",
      options: [
        "A painting technique",
        "The contrast between light and dark",
        "A type of sculpture",
        "A color mixing method",
      ],
      correct: 1,
      explanation: "Chiaroscuro is the dramatic contrast between light and dark in art.",
    },
    {
      question: "What are the three primary colors?",
      options: ["Red, green, blue", "Red, yellow, blue", "Yellow, orange, red", "Blue, purple, green"],
      correct: 1,
      explanation: "The traditional primary colors in art are red, yellow, and blue.",
    },
    {
      question: "What is a self-portrait?",
      options: ["A painting of nature", "An artist's painting of themselves", "A sculpture", "A landscape painting"],
      correct: 1,
      explanation: "A self-portrait is an artwork where the artist depicts themselves.",
    },
    {
      question: "What medium did Michelangelo use for the Sistine Chapel ceiling?",
      options: ["Oil paint", "Watercolor", "Fresco", "Acrylic"],
      correct: 2,
      explanation: "Michelangelo used fresco, painting on wet plaster.",
    },
    {
      question: "What is perspective in art?",
      options: ["The use of color", "Creating the illusion of depth", "Painting portraits", "Using different brushes"],
      correct: 1,
      explanation: "Perspective is a technique used to create the illusion of depth and space.",
    },
    {
      question: "What is a still life?",
      options: ["A portrait", "A landscape", "Inanimate objects", "Moving subjects"],
      correct: 2,
      explanation: "A still life depicts inanimate objects like fruit, flowers, or household items.",
    },
    {
      question: "What is the difference between hue and saturation?",
      options: [
        "Hue is color, saturation is intensity",
        "They're the same thing",
        "Hue is brightness, saturation is color",
        "Hue is darkness, saturation is lightness",
      ],
      correct: 0,
      explanation: "Hue refers to the color itself, while saturation refers to the intensity or purity of that color.",
    },
    {
      question: "What art movement was Pablo Picasso associated with?",
      options: ["Impressionism", "Cubism", "Surrealism", "Realism"],
      correct: 1,
      explanation: "Pablo Picasso was a founder of the Cubist movement.",
    },
  ],
  Citizenship: [
    {
      question: "At what age can you vote in UK general elections?",
      options: ["16", "17", "18", "21"],
      correct: 2,
      explanation: "You can vote in UK general elections from age 18.",
    },
    {
      question: "What is democracy?",
      options: ["Rule by one person", "Rule by the people", "Rule by the wealthy", "Rule by the military"],
      correct: 1,
      explanation: "Democracy means government by the people, usually through elected representatives.",
    },
    {
      question: "What is the UK Parliament made up of?",
      options: [
        "House of Commons only",
        "House of Lords only",
        "House of Commons and House of Lords",
        "Prime Minister and Cabinet",
      ],
      correct: 2,
      explanation: "UK Parliament consists of the House of Commons and House of Lords.",
    },
    {
      question: "What is a human right?",
      options: ["Something you earn", "Something you buy", "Something you're born with", "Something you win"],
      correct: 2,
      explanation: "Human rights are fundamental rights and freedoms that belong to every person from birth.",
    },
    {
      question: "What is the role of a jury?",
      options: ["To make laws", "To decide guilt or innocence", "To arrest criminals", "To sentence criminals"],
      correct: 1,
      explanation: "A jury's role is to listen to evidence and decide whether someone is guilty or innocent.",
    },
    {
      question: "What is the difference between a right and a responsibility?",
      options: [
        "There is no difference",
        "Rights are what you can do, responsibilities are what you should do",
        "Rights are for adults, responsibilities are for children",
        "Rights cost money, responsibilities are free",
      ],
      correct: 1,
      explanation: "Rights are entitlements you have, while responsibilities are duties you should fulfill.",
    },
    {
      question: "What is prejudice?",
      options: [
        "A fair judgment",
        "An unfair opinion formed without knowledge",
        "A legal decision",
        "A democratic vote",
      ],
      correct: 1,
      explanation: "Prejudice is an unfair opinion or feeling formed without adequate knowledge or experience.",
    },
    {
      question: "What is the purpose of taxes?",
      options: ["To punish people", "To fund public services", "To make people poor", "To help businesses"],
      correct: 1,
      explanation: "Taxes fund public services like healthcare, education, and infrastructure.",
    },
    {
      question: "What is equality?",
      options: [
        "Everyone being the same",
        "Everyone having the same opportunities",
        "Everyone earning the same money",
        "Everyone looking the same",
      ],
      correct: 1,
      explanation: "Equality means everyone having the same opportunities and being treated fairly.",
    },
    {
      question: "What is the rule of law?",
      options: [
        "Only some people follow laws",
        "Laws apply equally to everyone",
        "Rich people make the laws",
        "Laws change every day",
      ],
      correct: 1,
      explanation: "The rule of law means that laws apply equally to everyone, including those in power.",
    },
  ],
  Computing: [
    {
      question: "What does CPU stand for?",
      options: ["Computer Processing Unit", "Central Processing Unit", "Central Program Unit", "Computer Program Unit"],
      correct: 1,
      explanation: "CPU stands for Central Processing Unit, the main processor of a computer.",
    },
    {
      question: "What is an algorithm?",
      options: ["A type of computer", "A step-by-step procedure", "A programming language", "A computer virus"],
      correct: 1,
      explanation: "An algorithm is a step-by-step procedure for solving a problem or completing a task.",
    },
    {
      question: "What does HTML stand for?",
      options: [
        "High Tech Modern Language",
        "HyperText Markup Language",
        "Home Tool Markup Language",
        "HyperText Modern Language",
      ],
      correct: 1,
      explanation: "HTML stands for HyperText Markup Language, used to create web pages.",
    },
    {
      question: "What is binary?",
      options: ["A base-10 number system", "A base-2 number system", "A programming language", "A type of computer"],
      correct: 1,
      explanation: "Binary is a base-2 number system using only 0s and 1s, which computers use internally.",
    },
    {
      question: "What is a loop in programming?",
      options: ["An error in code", "A repeated set of instructions", "A type of variable", "A computer component"],
      correct: 1,
      explanation: "A loop is a programming construct that repeats a set of instructions.",
    },
    {
      question: "What does WWW stand for?",
      options: ["World Wide Web", "World Wide Website", "World Web Wide", "Wide World Web"],
      correct: 0,
      explanation: "WWW stands for World Wide Web, the system of interlinked hypertext documents.",
    },
    {
      question: "What is a variable in programming?",
      options: ["A fixed value", "A storage location with a name", "A type of loop", "An error message"],
      correct: 1,
      explanation: "A variable is a named storage location that can hold different values.",
    },
    {
      question: "What is debugging?",
      options: ["Writing new code", "Finding and fixing errors", "Deleting programs", "Installing software"],
      correct: 1,
      explanation: "Debugging is the process of finding and fixing errors or bugs in computer programs.",
    },
    {
      question: "What is the Internet?",
      options: ["A single computer", "A global network of computers", "A programming language", "A type of software"],
      correct: 1,
      explanation: "The Internet is a global network of interconnected computers.",
    },
    {
      question: "What is a database?",
      options: ["A programming language", "An organized collection of data", "A type of computer", "A web browser"],
      correct: 1,
      explanation: "A database is an organized collection of structured information or data.",
    },
  ],
  "Design & Technology": [
    {
      question: "What is CAD?",
      options: ["Computer Aided Design", "Computer And Design", "Creative Art Design", "Computer Advanced Design"],
      correct: 0,
      explanation: "CAD stands for Computer Aided Design, used to create technical drawings and models.",
    },
    {
      question: "What is a prototype?",
      options: ["The final product", "An early model used for testing", "A broken product", "A expensive product"],
      correct: 1,
      explanation: "A prototype is an early sample or model built to test a concept or process.",
    },
    {
      question: "What is sustainability in design?",
      options: [
        "Making products quickly",
        "Making products cheaply",
        "Meeting present needs without compromising future generations",
        "Making products look good",
      ],
      correct: 2,
      explanation:
        "Sustainability means meeting present needs without compromising the ability of future generations to meet their needs.",
    },
    {
      question: "What is ergonomics?",
      options: [
        "The study of colors",
        "The study of materials",
        "The study of how people interact with products",
        "The study of costs",
      ],
      correct: 2,
      explanation: "Ergonomics is the study of designing products that fit the human body and its movements.",
    },
    {
      question: "What is a constraint in design?",
      options: ["A helpful feature", "A limitation or restriction", "A design goal", "A material choice"],
      correct: 1,
      explanation: "A constraint is a limitation or restriction that affects the design process.",
    },
    {
      question: "What is the design cycle?",
      options: [
        "A circular tool",
        "A repeated process of design, make, evaluate",
        "A type of machine",
        "A design software",
      ],
      correct: 1,
      explanation: "The design cycle is the iterative process of designing, making, and evaluating products.",
    },
    {
      question: "What is a smart material?",
      options: [
        "A very strong material",
        "A material that changes properties in response to stimuli",
        "A expensive material",
        "A lightweight material",
      ],
      correct: 1,
      explanation:
        "Smart materials can change their properties in response to external stimuli like temperature or light.",
    },
    {
      question: "What is quality control?",
      options: [
        "Making products expensive",
        "Ensuring products meet standards",
        "Making products quickly",
        "Designing products",
      ],
      correct: 1,
      explanation: "Quality control ensures that products meet specified standards and requirements.",
    },
    {
      question: "What is mass production?",
      options: [
        "Making one product",
        "Making products by hand",
        "Making large quantities of identical products",
        "Making custom products",
      ],
      correct: 2,
      explanation: "Mass production involves manufacturing large quantities of standardized products.",
    },
    {
      question: "What is anthropometrics?",
      options: [
        "The study of colors",
        "The study of human body measurements",
        "The study of materials",
        "The study of machines",
      ],
      correct: 1,
      explanation: "Anthropometrics is the study of human body measurements for design purposes.",
    },
  ],
  Geography: [
    {
      question: "What is the longest river in the world?",
      options: ["Amazon", "Nile", "Mississippi", "Yangtze"],
      correct: 1,
      explanation: "The Nile River in Africa is generally considered the longest river in the world.",
    },
    {
      question: "What causes earthquakes?",
      options: ["Weather changes", "Tectonic plate movement", "Ocean currents", "Wind patterns"],
      correct: 1,
      explanation: "Earthquakes are caused by the movement of tectonic plates in the Earth's crust.",
    },
    {
      question: "What is the water cycle?",
      options: [
        "Water moving through pipes",
        "The continuous movement of water on Earth",
        "Water in bottles",
        "Water in rivers only",
      ],
      correct: 1,
      explanation:
        "The water cycle is the continuous movement of water through evaporation, condensation, and precipitation.",
    },
    {
      question: "What is climate?",
      options: ["Today's weather", "Average weather over a long period", "Temperature only", "Rainfall only"],
      correct: 1,
      explanation: "Climate is the average weather conditions in an area over a long period of time.",
    },
    {
      question: "What is urbanization?",
      options: ["People moving to cities", "People moving to farms", "Building roads", "Planting trees"],
      correct: 0,
      explanation: "Urbanization is the process of people moving from rural areas to cities.",
    },
    {
      question: "What is a watershed?",
      options: [
        "A type of dam",
        "An area that drains into a river system",
        "A water treatment plant",
        "A type of lake",
      ],
      correct: 1,
      explanation: "A watershed is an area of land that drains water into a particular river system.",
    },
    {
      question: "What causes seasons?",
      options: ["Distance from the sun", "Earth's tilt", "Ocean currents", "Wind patterns"],
      correct: 1,
      explanation: "Seasons are caused by Earth's tilted axis as it orbits the sun.",
    },
    {
      question: "What is erosion?",
      options: ["Building up land", "Wearing away of land", "Planting crops", "Building cities"],
      correct: 1,
      explanation: "Erosion is the process of wearing away rock and soil by wind, water, or ice.",
    },
    {
      question: "What is population density?",
      options: ["How tall people are", "How many people per unit area", "How old people are", "How rich people are"],
      correct: 1,
      explanation: "Population density is the number of people living per unit area of land.",
    },
    {
      question: "What is a biome?",
      options: [
        "A type of animal",
        "A large ecosystem with similar climate and organisms",
        "A type of plant",
        "A weather pattern",
      ],
      correct: 1,
      explanation: "A biome is a large ecosystem characterized by similar climate, plants, and animals.",
    },
  ],
  History: [
    {
      question: "When did World War II end?",
      options: ["1944", "1945", "1946", "1947"],
      correct: 1,
      explanation: "World War II ended in 1945 with the surrender of Japan in September.",
    },
    {
      question: "Who was the first person to walk on the moon?",
      options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
      correct: 1,
      explanation: "Neil Armstrong was the first person to walk on the moon on July 20, 1969.",
    },
    {
      question: "What was the Industrial Revolution?",
      options: ["A war", "A period of major technological change", "A political movement", "A natural disaster"],
      correct: 1,
      explanation: "The Industrial Revolution was a period of major technological, economic, and social change.",
    },
    {
      question: "When did the Berlin Wall fall?",
      options: ["1987", "1988", "1989", "1990"],
      correct: 2,
      explanation: "The Berlin Wall fell on November 9, 1989, marking the end of the Cold War era.",
    },
    {
      question: "Who was Martin Luther King Jr.?",
      options: ["A president", "A civil rights leader", "A scientist", "A writer"],
      correct: 1,
      explanation: "Martin Luther King Jr. was a prominent leader in the American civil rights movement.",
    },
    {
      question: "What was the Holocaust?",
      options: [
        "A celebration",
        "The systematic persecution and murder of Jews by Nazi Germany",
        "A natural disaster",
        "A scientific discovery",
      ],
      correct: 1,
      explanation: "The Holocaust was the systematic persecution and murder of six million Jews by Nazi Germany.",
    },
    {
      question: "When did the Titanic sink?",
      options: ["1910", "1911", "1912", "1913"],
      correct: 2,
      explanation: "The Titanic sank on April 15, 1912, after hitting an iceberg.",
    },
    {
      question: "What was the Cold War?",
      options: ["A war in winter", "A period of tension between the US and Soviet Union", "A civil war", "A world war"],
      correct: 1,
      explanation: "The Cold War was a period of political tension between the United States and Soviet Union.",
    },
    {
      question: "Who was Winston Churchill?",
      options: ["A scientist", "British Prime Minister during WWII", "An artist", "A sports player"],
      correct: 1,
      explanation: "Winston Churchill was the British Prime Minister who led Britain during World War II.",
    },
    {
      question: "What was the Renaissance?",
      options: ["A war", "A period of cultural rebirth in Europe", "A natural disaster", "A political system"],
      correct: 1,
      explanation: "The Renaissance was a period of cultural, artistic, and intellectual rebirth in Europe.",
    },
  ],
  Languages: [
    {
      question: "What does 'Bonjour' mean in English?",
      options: ["Goodbye", "Hello", "Thank you", "Please"],
      correct: 1,
      explanation: "'Bonjour' is French for 'Hello' or 'Good day'.",
    },
    {
      question: "How do you say 'thank you' in Spanish?",
      options: ["Por favor", "De nada", "Gracias", "Hola"],
      correct: 2,
      explanation: "'Gracias' means 'thank you' in Spanish.",
    },
    {
      question: "What is the most spoken language in the world?",
      options: ["English", "Mandarin Chinese", "Spanish", "Hindi"],
      correct: 1,
      explanation: "Mandarin Chinese is spoken by the most people as a first language.",
    },
    {
      question: "What does 'Guten Tag' mean?",
      options: ["Good morning", "Good day", "Good evening", "Good night"],
      correct: 1,
      explanation: "'Guten Tag' is German for 'Good day' or 'Hello'.",
    },
    {
      question: "How do you say 'yes' in French?",
      options: ["Non", "Oui", "Si", "Ja"],
      correct: 1,
      explanation: "'Oui' means 'yes' in French.",
    },
    {
      question: "What language is spoken in Brazil?",
      options: ["Spanish", "Portuguese", "Italian", "French"],
      correct: 1,
      explanation: "Portuguese is the official language of Brazil.",
    },
    {
      question: "How do you say 'water' in Spanish?",
      options: ["Agua", "Fuego", "Tierra", "Aire"],
      correct: 0,
      explanation: "'Agua' means 'water' in Spanish.",
    },
    {
      question: "What does 'Auf Wiedersehen' mean?",
      options: ["Hello", "Goodbye", "Thank you", "Please"],
      correct: 1,
      explanation: "'Auf Wiedersehen' is German for 'Goodbye'.",
    },
    {
      question: "How do you say 'please' in French?",
      options: ["Merci", "Pardon", "S'il vous plaît", "Excusez-moi"],
      correct: 2,
      explanation: "'S'il vous plaît' means 'please' in French.",
    },
    {
      question: "What is a cognate?",
      options: [
        "A grammar rule",
        "Words that look similar in different languages",
        "A type of verb",
        "A pronunciation guide",
      ],
      correct: 1,
      explanation: "Cognates are words that look similar and have similar meanings in different languages.",
    },
  ],
  Music: [
    {
      question: "How many lines are on a musical staff?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "A musical staff has 5 lines and 4 spaces.",
    },
    {
      question: "What does 'forte' mean in music?",
      options: ["Soft", "Loud", "Fast", "Slow"],
      correct: 1,
      explanation: "'Forte' (f) means to play loudly.",
    },
    {
      question: "What is a chord?",
      options: ["One note", "Two notes", "Three or more notes played together", "A rhythm pattern"],
      correct: 2,
      explanation: "A chord is three or more notes played simultaneously.",
    },
    {
      question: "What is the time signature 4/4?",
      options: ["4 beats per measure", "4 measures per beat", "4 notes per chord", "4 instruments playing"],
      correct: 0,
      explanation: "4/4 time signature means 4 quarter-note beats per measure.",
    },
    {
      question: "What family does the violin belong to?",
      options: ["Brass", "Woodwind", "String", "Percussion"],
      correct: 2,
      explanation: "The violin belongs to the string family of instruments.",
    },
    {
      question: "What is a scale?",
      options: ["A loud sound", "A sequence of musical notes", "A type of instrument", "A rhythm pattern"],
      correct: 1,
      explanation: "A scale is a sequence of musical notes in ascending or descending order.",
    },
    {
      question: "What does 'piano' mean in music?",
      options: ["The instrument", "Soft", "Fast", "High"],
      correct: 1,
      explanation: "'Piano' (p) means to play softly.",
    },
    {
      question: "How many keys are on a standard piano?",
      options: ["76", "88", "96", "104"],
      correct: 1,
      explanation: "A standard piano has 88 keys (52 white and 36 black).",
    },
    {
      question: "What is tempo?",
      options: ["Volume", "Speed of music", "Pitch", "Harmony"],
      correct: 1,
      explanation: "Tempo refers to the speed or pace of music.",
    },
    {
      question: "What is an octave?",
      options: ["8 notes", "The interval between two notes with the same name", "A type of chord", "A rhythm pattern"],
      correct: 1,
      explanation: "An octave is the interval between two notes where one has twice the frequency of the other.",
    },
  ],
  "Physical Education": [
    {
      question: "How many players are on a basketball team on court?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      explanation: "Each basketball team has 5 players on the court at one time.",
    },
    {
      question: "What is the maximum score in ten-pin bowling?",
      options: ["200", "250", "300", "350"],
      correct: 2,
      explanation: "A perfect game in ten-pin bowling scores 300 points.",
    },
    {
      question: "How long is a marathon?",
      options: ["26.2 miles", "25 miles", "30 miles", "24 miles"],
      correct: 0,
      explanation: "A marathon is 26.2 miles or 42.195 kilometers long.",
    },
    {
      question: "What does BMI stand for?",
      options: ["Body Mass Index", "Basic Metabolic Indicator", "Body Measurement Index", "Basic Mass Indicator"],
      correct: 0,
      explanation: "BMI stands for Body Mass Index, a measure of body fat based on height and weight.",
    },
    {
      question: "How many periods are in an ice hockey game?",
      options: ["2", "3", "4", "5"],
      correct: 1,
      explanation: "An ice hockey game has 3 periods of 20 minutes each.",
    },
    {
      question: "What is aerobic exercise?",
      options: ["Exercise without oxygen", "Exercise with oxygen", "Strength training", "Flexibility training"],
      correct: 1,
      explanation: "Aerobic exercise uses oxygen to meet energy demands during exercise.",
    },
    {
      question: "How many points is a touchdown worth in American football?",
      options: ["3", "6", "7", "8"],
      correct: 1,
      explanation: "A touchdown is worth 6 points (with the option for extra points).",
    },
    {
      question: "What is flexibility?",
      options: ["Muscle strength", "Range of motion in joints", "Heart rate", "Body weight"],
      correct: 1,
      explanation: "Flexibility refers to the range of motion available in joints.",
    },
    {
      question: "How many sets do you need to win a tennis match?",
      options: ["1", "2", "3", "It depends"],
      correct: 3,
      explanation: "Tennis matches can be best of 3 sets or best of 5 sets depending on the tournament.",
    },
    {
      question: "What is the target heart rate zone for moderate exercise?",
      options: [
        "50-70% of max heart rate",
        "70-85% of max heart rate",
        "85-95% of max heart rate",
        "95-100% of max heart rate",
      ],
      correct: 0,
      explanation: "Moderate exercise should be performed at 50-70% of maximum heart rate.",
    },
  ],
}

const subjects = [
  {
    name: "English",
    lessons: 60,
    duration: "12 months",
    difficulty: "Intermediate",
    description: "Literature analysis, creative writing and language skills",
    color: "bg-blue-100 text-blue-800",
  },
  {
    name: "Mathematics",
    lessons: 55,
    duration: "12 months",
    difficulty: "Intermediate",
    description: "Algebra, geometry, statistics and probability",
    color: "bg-green-100 text-green-800",
  },
  {
    name: "Science",
    lessons: 50,
    duration: "12 months",
    difficulty: "Intermediate",
    description: "Biology, chemistry and physics fundamentals",
    color: "bg-purple-100 text-purple-800",
  },
  {
    name: "Art & Design",
    lessons: 35,
    duration: "8 months",
    difficulty: "Intermediate",
    description: "Advanced techniques and art history",
    color: "bg-pink-100 text-pink-800",
  },
  {
    name: "Citizenship",
    lessons: 25,
    duration: "6 months",
    difficulty: "Intermediate",
    description: "Rights, responsibilities and democracy",
    color: "bg-red-100 text-red-800",
  },
  {
    name: "Computing",
    lessons: 40,
    duration: "8 months",
    difficulty: "Intermediate",
    description: "Programming, algorithms and computational thinking",
    color: "bg-indigo-100 text-indigo-800",
  },
  {
    name: "Design & Technology",
    lessons: 35,
    duration: "8 months",
    difficulty: "Intermediate",
    description: "Engineering, electronics and product design",
    color: "bg-orange-100 text-orange-800",
  },
  {
    name: "Geography",
    lessons: 40,
    duration: "10 months",
    difficulty: "Intermediate",
    description: "Physical and human geography with fieldwork",
    color: "bg-teal-100 text-teal-800",
  },
  {
    name: "History",
    lessons: 40,
    duration: "10 months",
    difficulty: "Intermediate",
    description: "Medieval to modern history with source analysis",
    color: "bg-amber-100 text-amber-800",
  },
  {
    name: "Languages",
    lessons: 45,
    duration: "12 months",
    difficulty: "Intermediate",
    description: "Modern foreign languages with cultural studies",
    color: "bg-cyan-100 text-cyan-800",
  },
  {
    name: "Music",
    lessons: 30,
    duration: "8 months",
    difficulty: "Intermediate",
    description: "Performance, composition and music technology",
    color: "bg-rose-100 text-rose-800",
  },
  {
    name: "Physical Education",
    lessons: 40,
    duration: "12 months",
    difficulty: "Intermediate",
    description: "Team sports, individual activities and health",
    color: "bg-emerald-100 text-emerald-800",
  },
]

export default function KS3Page() {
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
                  className="bg-purple-500 h-2 rounded-full transition-all duration-300"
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
                      onClick={() => handleAnswerSelect(index)}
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
      <section className="bg-gradient-to-r from-purple-500 to-purple-700 text-white py-16">
        <div className="container mx-auto px-4">
          <Link
            href="/programs"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Programs
          </Link>

          <div className="flex flex-col items-center text-center">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6 text-white">Key Stage 3</h1>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-white/90">
              Comprehensive secondary education for ages 11-14. Building advanced knowledge and skills across all
              subjects with focus on critical thinking and independent learning.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Ages 11-14</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">12 Core Subjects</Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">Intermediate Level</Badge>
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
                    <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-purple-700">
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
                    className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white hover:from-purple-600 hover:to-purple-800 group"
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
