let currentQuestionIndex = 0;
let score = 0;

// Array of questions, answers, and the correct answer index
const questions = [
    {
        question: "What is the capital of France?",
        answers: ["Berlin", "Madrid", "Paris", "Rome"],
        correctAnswer: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Earth", "Mars", "Jupiter", "Venus"],
        correctAnswer: 1
    },
    {
        question: "Who painted the Mona Lisa?",
        answers: ["Picasso", "Van Gogh", "Da Vinci", "Dali"],
        correctAnswer: 2
    },
    {
        question: "Which is the largest ocean on Earth?",
        answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correctAnswer: 3
    }
    // Add more questions here if you want
];

// Function to load the question
function loadQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById("question").textContent = question.question;
    const buttons = document.querySelectorAll(".answers button");
    question.answers.forEach((answer, index) => {
        buttons[index].textContent = answer;
    });
    document.getElementById("feedback").textContent = "";
    document.getElementById("next-question").style.display = "none"; // Hide the "Next" button initially
}

// Function to check if the answer is correct
function checkAnswer(answerIndex) {
    const question = questions[currentQuestionIndex];
    const feedback = document.getElementById("feedback");

    if (answerIndex === question.correctAnswer) {
        feedback.textContent = "Correct!";
        score++;
    } else {
        feedback.textContent = "Incorrect!";
    }

    document.getElementById("score").textContent = score;
    document.getElementById("next-question").style.display = "inline-block"; // Show the "Next" button
}

// Function to move to the next question
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Function to show the final score after all questions are answered
function showResults() {
    document.getElementById("quiz-container").innerHTML = `
        <h1>Quiz Completed!</h1>
        <p>Your final score: ${score} out of ${questions.length}</p>
        <button onclick="restartQuiz()">Play Again</button>
    `;
}

// Function to restart the quiz
function restartQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    document.getElementById("quiz-container").innerHTML = `
        <h1>Interactive Quiz</h1>
        <div id="question-container">
            <p id="question" class="question">Loading question...</p>
            <div class="answers">
                <button onclick="checkAnswer(0)">Answer 1</button>
                <button onclick="checkAnswer(1)">Answer 2</button>
                <button onclick="checkAnswer(2)">Answer 3</button>
                <button onclick="checkAnswer(3)">Answer 4</button>
            </div>
        </div>
        <p id="feedback"></p>
        <p>Score: <span id="score">0</span></p>
        <button id="next-question" onclick="nextQuestion()" style="display:none;">Next Question</button>
    `;
    loadQuestion();
}

// Initial call to load the first question
loadQuestion();
