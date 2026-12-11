// Questions Array: Stores the questions, possible options, and the correct answer
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlink and Text Markup Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: [
            "font-color",
            "text-color",
            "color",
            "background-color"
        ],
        answer: "color"
    },
    {
        question: "Which JavaScript method is used to select an HTML element by its ID?",
        options: [
            "document.querySelectorAll()",
            "document.getElementById()",
            "document.getElementsByClass()",
            "document.findElement()"
        ],
        answer: "document.getElementById()"
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: [
            "<js>",
            "<javascript>",
            "<script>",
            "<link>"
        ],
        answer: "<script>"
    },
    {
        question: "How do you write 'Hello World' in an alert box in JavaScript?",
        options: [
            "msg('Hello World');",
            "alertBox('Hello World');",
            "msgBox('Hello World');",
            "alert('Hello World');"
        ],
        answer: "alert('Hello World');"
    }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
const TIME_LIMIT = 15;
let timeLeft = TIME_LIMIT;
let answerSubmitted = false;

// DOM Elements
const questionCounterEl = document.getElementById("question-counter");
const timeLeftEl = document.getElementById("time-left");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackSectionEl = document.getElementById("feedback-section");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const scoreDisplayEl = document.getElementById("score-display");
const restartBtn = document.getElementById("restart-btn");
const quizSectionEl = document.getElementById("quiz-section");

// Randomly shuffles the questions to ensure each quiz is different
function shuffleQuestions(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// Sets a countdown timer for answering each question
function startTimer() {
    clearInterval(timer);
    timeLeft = TIME_LIMIT;
    timeLeftEl.textContent = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        timeLeftEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeOut();
        }
    }, 1000);
}

// Handles what happens when the timer reaches 0
function handleTimeOut() {
    if (answerSubmitted) return;
    answerSubmitted = true;

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    highlightAnswers(null, currentQuestion.answer);

    feedbackSectionEl.textContent = `Time's up! The correct answer is: ${currentQuestion.answer}`;
    feedbackSectionEl.className = "feedback incorrect";
    feedbackSectionEl.classList.remove("hidden");

    submitBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
}

// Displays the current question and answer options
function displayQuestion() {
    answerSubmitted = false;
    feedbackSectionEl.classList.add("hidden");
    submitBtn.classList.remove("hidden");
    nextBtn.classList.add("hidden");

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionCounterEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    questionTextEl.textContent = currentQuestion.question;

    optionsContainerEl.innerHTML = "";

    currentQuestion.options.forEach((option) => {
        const label = document.createElement("label");
        label.className = "option-label";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "quiz-option";
        radio.value = option;

        const span = document.createElement("span");
        span.textContent = option;

        label.appendChild(radio);
        label.appendChild(span);
        optionsContainerEl.appendChild(label);
    });
}

// Helper to visually mark correct and incorrect options
function highlightAnswers(selectedValue, correctValue) {
    const labels = optionsContainerEl.querySelectorAll(".option-label");
    labels.forEach((label) => {
        const input = label.querySelector("input");
        input.disabled = true;

        if (input.value === correctValue) {
            label.classList.add("correct");
        } else if (input.value === selectedValue) {
            label.classList.add("incorrect");
        }
    });
}

// Checks whether the selected answer is correct and updates the score
function checkAnswer() {
    if (answerSubmitted) return;

    const selectedOption = document.querySelector('input[name="quiz-option"]:checked');
    if (!selectedOption) {
        alert("Please select an answer before submitting!");
        return;
    }

    answerSubmitted = true;
    clearInterval(timer);

    const userAnswer = selectedOption.value;
    const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;

    highlightAnswers(userAnswer, correctAnswer);

    if (userAnswer === correctAnswer) {
        score++;
        scoreDisplayEl.textContent = `Score: ${score}`;
        feedbackSectionEl.textContent = "Correct! Well done.";
        feedbackSectionEl.className = "feedback correct";
    } else {
        feedbackSectionEl.textContent = `Incorrect! The correct answer is: ${correctAnswer}`;
        feedbackSectionEl.className = "feedback incorrect";
    }

    feedbackSectionEl.classList.remove("hidden");
    submitBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
}

// Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        displayQuestion();
        startTimer();
    } else {
        endQuiz();
    }
}

// Displays final score in the footer when the quiz ends
function endQuiz() {
    clearInterval(timer);
    quizSectionEl.classList.add("hidden");
    scoreDisplayEl.textContent = `Quiz Completed! Final Score: ${score} out of ${shuffledQuestions.length}`;
    restartBtn.classList.remove("hidden");
}

// Starts the quiz by shuffling the questions, displaying the first question, and starting the timer
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    scoreDisplayEl.textContent = `Score: ${score}`;
    quizSectionEl.classList.remove("hidden");
    restartBtn.classList.add("hidden");

    shuffledQuestions = shuffleQuestions(questions);
    displayQuestion();
    startTimer();
}

// Event Listeners
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Initialize quiz on page load
startQuiz();
