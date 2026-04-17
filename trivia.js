const readline = require("readline");

// Create interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Questions array
const questions = [
  {
    question: "What identity document is required to travel to different countries around the world?",
    options: ["A. Drivers License", "B. Identification Card", "C. Vooters Card", "D. Passport"],
    answer: "D"
  },
  {
    question: "What's the best selling book of all time?",
    options: ["A. Rich Dad Poor Dad", "B. Goosebumps", "C. Bible", "D. Alex Rider"],
    answer: "C"
  },
  {
    question: "What does CLI stand for?",
    options: [
      "A. Command Line Interface",
      "B. Computer Linked Input",
      "C. Code Level Integration",
      "D. Central Logic Interface"
    ],
    answer: "A"
  }
];

// Variables
let score = 0;
let currentQuestion = 0;
let timeLimit = 10000; // 10 seconds per question

// Ask question function
function askQuestion() {
  if (currentQuestion >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestion];

  console.log(`\nQuestion ${currentQuestion + 1}: ${q.question}`);
  q.options.forEach(option => console.log(option));

  let answered = false;

  // Timer
  const timer = setTimeout(() => {
    if (!answered) {
      console.log("\n⏰ Time's up!");
      currentQuestion++;
      askQuestion();
    }
  }, timeLimit);

  rl.question("\nYour answer: ", (input) => {
    answered = true;
    clearTimeout(timer);

    if (input.toUpperCase() === q.answer) {
      console.log("✅ Correct!");
      score++;
    } else {
      console.log(`❌ Wrong! Correct answer: ${q.answer}`);
    }

    currentQuestion++;
    askQuestion();
  });
}

// Start game
function startGame() {
  console.log("🎮 Welcome to the Trivia Game!");
  console.log("You have 10 seconds per question.");

  rl.question("Press ENTER to start...", () => {
    askQuestion();
  });
}

// End game
function endGame() {
  console.log("\n🏁 Game Over!");
  console.log(`Your Score: ${score}/${questions.length}`);

  // Feedback using array method
  const percentage = (score / questions.length) * 100;

  const feedback = [
    { min: 80, message: "🔥 Excellent!" },
    { min: 50, message: "👍 Good job!" },
    { min: 0, message: "📚 Keep practicing!" }
  ];

  const result = feedback.find(f => percentage >= f.min);

  console.log(`Result: ${result.message}`);

  rl.close();
}

// Run game
startGame();