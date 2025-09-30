const quizData = [
    {
        question: "Which array method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: 0
    },
    {
        question: "What will the following expression return: '5' + 3?",
        options: ["8", "'8'", "'53'", "Error"],
        answer: 2
    },
    {
        question: "Which operator is used to compare both value and type in JavaScript?",
        options: ["==", "!=", "===", "="],
        answer: 2
    },
    {
        question: "Which of the following is a JavaScript data type?",
        options: ["float", "double", "boolean", "decimal"],
        answer: 2
    },
    {
        question: "What does console.log() do in JavaScript?",
        options: ["Writes a message in an alert box", "Logs a message to the console", "Prompts the user for input", "Displays a message in a popup"],
        answer: 1
    }
];

let score = 0;
let currentQuestionIndex = 0;
const startContainer = document.getElementById('start-container');
const startButton = document.getElementById('start-button');
const quizContainer = document.getElementById('quiz-container');
const questionContainer = document.getElementById('question-container');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const scoreContainer = document.getElementById('score-container');
const restartButton = document.getElementById('restart-button');

startButton.addEventListener("click", startQuiz);

function startQuiz() {
    score = 0;
    currentQuestionIndex = 0; 

    // show/hide containers
    quizContainer.classList.remove('hidden');
    scoreContainer.classList.add('hidden');
    startContainer.classList.add('hidden');

    loadQuestion(); // load the first question
}

function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5); //makes a shuffled copy of the original quizData array
}

const shuffledQuizData = shuffleArray([...quizData]); //shuffled version is stored in a shuffledQuizData variable

function loadQuestion() {
    let currentQuestion = shuffledQuizData[currentQuestionIndex];
    
    // resets the screen
    optionsContainer.style.backgroundColor = ""; //resets color
    questionContainer.textContent = ''; //clears the previous question text
    optionsContainer.innerHTML = ''; //clears the old answer buttons
    nextButton.disabled = true; //disables the "Next" button until a new answer is selected

    // sets the current question text into the question container on the page
    questionContainer.textContent = currentQuestion.question;
    // loops over the options and creates a button for each
    currentQuestion.options.forEach((option, index) => {
        const optionButton = document.createElement('button');
        optionButton.textContent = option;
        optionButton.addEventListener('click', () => selectOption(currentQuestion.answer, index));
        
        optionsContainer.appendChild(optionButton);
    });
    // changes the text of the button ("Show result", "Next")
    if (currentQuestionIndex === shuffledQuizData.length - 1) {
        nextButton.textContent = "Show result";
    } else {
        nextButton.textContent = "Next";
    }
}

function selectOption(correctIndex, selectedIndex) {
    const buttons = Array.from(optionsContainer.children); // makes an array of option buttons
        
    buttons.forEach((btn, idx) => { // loops over each answer button
        btn.disabled = true; // disables all buttons

        if (idx === correctIndex) {
            btn.style.backgroundColor = "green"; // if the button is the correct one, the color is green
            btn.style.color = "white"; 
        }

        if (idx === selectedIndex && selectedIndex !== correctIndex) {
            btn.style.backgroundColor = "red"; // if the button is the wrong one, the color is red
            btn.style.color = "white";
        }
    });

    // Updates the score if correct
    if (selectedIndex === correctIndex) {
        score++;
    }
        nextButton.disabled = false; // the next button is enabled
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuizData.length) {
        loadQuestion();   
    }
    else {
        showScore();
    }
}

nextButton.addEventListener("click", nextQuestion);

function showScore() {
    // show/hide containers
    quizContainer.classList.add('hidden');
    scoreContainer.classList.remove('hidden');

    // Updates the text and shows the final score
    const scoreText = document.getElementById('score');
    scoreText.textContent = `You scored ${score} out of ${shuffledQuizData.length}`;
}

function restartQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    // show/hide containers
    scoreContainer.classList.add('hidden');
    quizContainer.classList.add('hidden');
    startContainer.classList.remove('hidden');
}

restartButton.addEventListener("click", restartQuiz);