// Array of question objects
const quizData = [
    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlink Text Management Language"
        ],
        answer: 0
    },
    {
        question: "2. Which language is used for styling web pages?",
        options: ["JavaScript", "CSS", "Python"],
        answer: 1
    },
    {
        question: "3. Which keyword declares a variable in JavaScript?",
        options: ["var", "int", "string"],
        answer: 0
    }
];

let currentQuestion = 0;

let userAnswers = new Array(quizData.length).fill(null);

const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const feedback = document.getElementById("feedback");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
    const current = quizData[currentQuestion];
    questionText.textContent = current.question;
    optionsList.innerHTML = "";
    feedback.textContent = "";

    // Create radio buttons for each option
    current.options.forEach((option, index) => {
        const label = document.createElement("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "option";
        radio.value = index;

        if (userAnswers[currentQuestion] === index) {
            radio.checked = true;
            showFeedback(index);
        }

        
        radio.onclick = function () {
            userAnswers[currentQuestion] = index;
            showFeedback(index);
        };

        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + option));
        optionsList.appendChild(label);
    });

   
    prevBtn.disabled = currentQuestion === 0;

  
    nextBtn.textContent = currentQuestion === quizData.length - 1 ? "Submit" : "Next";
}

function showFeedback(selectedIndex) {
    const correctIndex = quizData[currentQuestion].answer;
    if (selectedIndex === correctIndex) {
        feedback.textContent = "Correct!";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "Incorrect!";
        feedback.style.color = "red";
    }
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function showResults() {
    let score = 0;
    for (let i = 0; i < quizData.length; i++) {
        if (userAnswers[i] === quizData[i].answer) {
            score++;
        }
    }

    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("result-box").style.display = "block";
    document.getElementById("score-text").textContent = `You scored ${score} out of ${quizData.length}!`;
}

function restartQuiz() {
    currentQuestion = 0;
    userAnswers.fill(null);
    document.getElementById("quiz-box").style.display = "block";
    document.getElementById("result-box").style.display = "none";
    loadQuestion();
}

// Start the quiz
loadQuestion();