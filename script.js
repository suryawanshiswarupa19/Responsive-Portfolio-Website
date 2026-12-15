
// Quiz Questions Array
// Each question contains four options and one correct answer.

const quizQuestions = [
    {
        question: "1. Which language is used to structure a web page?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: "HTML"
    },
    {
        question: "2. Which language is used to style web pages?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: "CSS"
    },
    {
        question: "3. Which language makes a website interactive?",
        options: ["JavaScript", "HTML", "SQL", "C"],
        answer: "JavaScript"
    },
    {
        question: "4. Which symbol is used for comments in JavaScript?",
        options: ["##", "//", "<!-- -->", "**"],
        answer: "//"
    },
    {
        question: "5. Which method selects an element using its ID?",
        options: [
            "getElementById()",
            "getElementsByClass()",
            "queryAll()",
            "selectId()"
        ],
        answer: "getElementById()"
    }
];

// Get HTML Elements
const questionElement = document.getElementById("question");
const answerOptions = document.getElementById("answer-options");
const questionNumber = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const feedbackElement = document.getElementById("feedback");

const submitButton = document.getElementById("submit-btn");
const nextButton = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");

const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const finalScore = document.getElementById("final-score");
const answerSummary = document.getElementById("answer-summary");
const restartButton = document.getElementById("restart-btn");

// Quiz Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let userAnswers = [];

// Display Current Question
function displayQuestion() {

    // Get Current Question
    const currentQuestion = quizQuestions[currentQuestionIndex];

    // Display Question Text
    questionElement.textContent = currentQuestion.question;

    // Display Question Number
    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

    // Display Current Score
    scoreElement.textContent = `Score: ${score}`;

    // Update Progress Bar
    const progress =
        (currentQuestionIndex / quizQuestions.length) * 100;

    progressBar.style.width = `${progress}%`;

    // Clear Previous Answers
    answerOptions.innerHTML = "";

    // Reset Selected Answer
    selectedAnswer = null;

    // Reset Feedback Message
    feedbackElement.textContent = "";

    // Disable Buttons Until Answer Is Selected
    submitButton.disabled = true;
    nextButton.disabled = true;

    // Show Submit Button
    submitButton.classList.remove("hidden");

    // Show Next Button
    nextButton.classList.remove("hidden");

    // Create Four Answer Buttons
    currentQuestion.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("answer-btn");

        // Handle Answer Selection
        button.addEventListener("click", function () {

            // Select Only One Answer
            selectedAnswer = option;

            // Remove Previous Selection
            const allButtons =
                answerOptions.querySelectorAll(".answer-btn");

            allButtons.forEach(btn => {
                btn.classList.remove("selected");
            });

            // Highlight Selected Answer
            button.classList.add("selected");

            // Enable Submit Button
            submitButton.disabled = false;
        });

        // Add Button to Answer Container
        answerOptions.appendChild(button);
    });
}

// Submit Answer
function submitAnswer() {

    // Stop If No Answer Is Selected
    if (selectedAnswer === null) {
        return;
    }

    const currentQuestion = quizQuestions[currentQuestionIndex];

    // Get All Answer Buttons
    const allButtons =
        answerOptions.querySelectorAll(".answer-btn");

    // Check Correct Answer
    const isCorrect = selectedAnswer === currentQuestion.answer;

    // Store User Answer
    userAnswers.push({
        question: currentQuestion.question,
        selected: selectedAnswer,
        correct: currentQuestion.answer,
        isCorrect: isCorrect
    });

    // Display Correct or Incorrect Result
    allButtons.forEach(button => {

        button.disabled = true;

        if (button.textContent === currentQuestion.answer) {
            button.classList.add("correct");
        }

        if (
            button.textContent === selectedAnswer &&
            !isCorrect
        ) {
            button.classList.add("incorrect");
        }
    });

    // Update Score
    if (isCorrect) {

        score++;

        feedbackElement.textContent = "Correct Answer! Well Done!";
        feedbackElement.style.color = "#28a745";

    } else {

        feedbackElement.textContent =
            `Incorrect! Correct Answer: ${currentQuestion.answer}`;

        feedbackElement.style.color = "#dc3545";
    }

    // Update Score Display
    scoreElement.textContent = `Score: ${score}`;

    // Disable Submit Button
    submitButton.disabled = true;

    // Enable Next Button
    nextButton.disabled = false;
}

// Submit Button Event
submitButton.addEventListener("click", submitAnswer);

// Next Question
function nextQuestion() {

    // Move to Next Question
    currentQuestionIndex++;

    // Check If Quiz Is Completed
    if (currentQuestionIndex < quizQuestions.length) {

        displayQuestion();

    } else {

        showResults();
    }
}

// Next Button Event
nextButton.addEventListener("click", nextQuestion);

// Show Final Results
function showResults() {

    // Hide Quiz Section
    quizSection.classList.add("hidden");

    // Show Results Section
    resultSection.classList.remove("hidden");

    // Display Final Score
    finalScore.textContent =
        `${score} / ${quizQuestions.length}`;

    // Fill Progress Bar
    progressBar.style.width = "100%";

    // Clear Previous Summary
    answerSummary.innerHTML = "";

    // Display Answer Summary
    userAnswers.forEach((answer, index) => {

        const summaryItem = document.createElement("div");

        summaryItem.classList.add("summary-item");

        if (answer.isCorrect) {

            summaryItem.classList.add("correct-summary");

            summaryItem.innerHTML = `
                <strong>Question ${index + 1}: Correct</strong>
                <p>Your Answer: ${answer.selected}</p>
            `;

        } else {

            summaryItem.classList.add("wrong-summary");

            summaryItem.innerHTML = `
                <strong>Question ${index + 1}: Incorrect</strong>
                <p>Your Answer: ${answer.selected}</p>
                <p>Correct Answer: ${answer.correct}</p>
            `;
        }

        answerSummary.appendChild(summaryItem);
    });
}

// Restart Quiz
function restartQuiz() {

    // Reset Quiz Variables
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    userAnswers = [];

    // Show Quiz Section
    quizSection.classList.remove("hidden");

    // Hide Results Section
    resultSection.classList.add("hidden");

    // Start Quiz Again
    displayQuestion();
}

// Restart Button Event
restartButton.addEventListener("click", restartQuiz);

// Start Quiz
displayQuestion();
