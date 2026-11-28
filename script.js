// Seleziono gli elementi HTML
const startButton = document.querySelector("#start-quiz");
const startScreen = document.querySelector(".start-screen");
const quizScreen = document.querySelector(".quiz-screen");

const answerList = document.querySelectorAll(".answer-list li");
const correctFeedback = document.querySelector(".correct-feedback");
const wrongFeedback = document.querySelector(".wrong-feedback");
const feedbackContainer = document.querySelector(".feedback-container");

const nextButton = document.querySelector(".next-button");
const questionList = document.querySelectorAll(".question");
let currentQuestion = 0;
let score = 0;

const resultScreen = document.querySelector(".result-screen");
const finalScore = document.querySelector(".final-score");

const retryButton = document.querySelector(".result-screen .primary-button");


correctFeedback.style.display = "none";
wrongFeedback.style.display = "none";
feedbackContainer.style.display = "none";

answerList.forEach(function(answer) {
    answer.style.pointerEvents = "auto";
});


// Ascolto il clic sul pulsante
startButton.addEventListener("click", function() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
});
answerList.forEach(function(answer) {
    answer.addEventListener("click", function() {

        // Blocca tutti i clic sulle risposte
        answerList.forEach(function(answer) {
            answer.style.pointerEvents = "none";
        });

        if (answer.classList.contains("correct")) {
            feedbackContainer.style.display = "flex";
            correctFeedback.style.display = "block";
            score++;
            
        } else {
            feedbackContainer.style.display = "flex";
            wrongFeedback.style.display = "block";
        }

    });
});

nextButton.addEventListener("click", function() {

    if (currentQuestion === 9) {

        quizScreen.classList.add("hidden");
        resultScreen.classList.remove("hidden");

        finalScore.textContent = score + " / 10";

    } else {

        currentQuestion++;

        questionList[currentQuestion - 1].classList.add("hidden");
        questionList[currentQuestion].classList.remove("hidden");

        if (currentQuestion === 9) {
            nextButton.textContent = "RESULT";
        }

        // Nascondo il feedback
        feedbackContainer.style.display = "none";
        correctFeedback.style.display = "none";
        wrongFeedback.style.display = "none";

        // Riabilito i clic sulle risposte
        answerList.forEach(function(answer) {
            answer.style.pointerEvents = "auto";
        });

    }

});

retryButton.addEventListener("click", function() {

    // Mostro la schermata iniziale
    startScreen.classList.remove("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");

    // Azzero il punteggio e la domanda corrente
    score = 0;
    currentQuestion = 0;

    // Nascondo tutte le domande
    questionList.forEach(function(question) {
        question.classList.add("hidden");
    });

    // Mostro la prima domanda
    questionList[0].classList.remove("hidden");

    // Ripristino il pulsante
    nextButton.textContent = "NEXT";

    // Nascondo i feedback
    feedbackContainer.style.display = "none";
    correctFeedback.style.display = "none";
    wrongFeedback.style.display = "none";

    // Riabilito i clic sulle risposte
    answerList.forEach(function(answer) {
        answer.style.pointerEvents = "auto";
    });

});