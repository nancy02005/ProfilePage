import { formatTime, calculateScore, getScoreMessage, initAnswers } from './utils.js';

// Quiz questions copied from original app
const quizQuestions = [
  {
    question: "What is the correct way to declare a variable in JavaScript?",
    options: [
      "var name = 'John';",
      "variable name = 'John';",
      "name = 'John';",
      "declare name = 'John';"
    ],
    correctAnswer: 0
  },
  {
    question: "Which of these is NOT a JavaScript data type?",
    options: ["String", "Boolean", "Character", "Number"],
    correctAnswer: 2
  },
  {
    question: "What does Array.isArray([1, 2, 3]) return?",
    options: ["true", "false", "undefined", "'[1, 2, 3]'"],
    correctAnswer: 0
  },
  {
    question: "What will console.log(typeof undefined) show?",
    options: ["'null'", "'undefined'", "'void'", "null"],
    correctAnswer: 1
  },
  {
    question: "Which loop is best for object properties?",
    options: ["for loop", "while loop", "for...in loop", "forEach loop"],
    correctAnswer: 2
  }
];

let currentQuestion = 0;
let answers = initAnswers(quizQuestions.length);
let timeLeft = 300;
let timerId = null;

// DOM nodes
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const timeoutScreen = document.getElementById('timeout-screen');

const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const timeoutRestartBtn = document.getElementById('timeout-restart-btn');

const timerDisplay = document.getElementById('timer');
const scoreDisplay = document.getElementById('score');
const totalQuestionsDisplay = document.getElementById('total-questions');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-fill');
const finalScore = document.getElementById('final-score');
const scoreMessage = document.getElementById('score-message');
const timeoutScore = document.getElementById('timeout-score');

function showScreen(screenId) {
  startScreen.style.display = 'none';
  quizScreen.style.display = 'none';
  resultsScreen.style.display = 'none';
  timeoutScreen.style.display = 'none';

  document.getElementById(screenId).style.display = 'block';
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(timeLeft);
}

function updateScoreDisplay() {
  let answeredCount = 0;
  for (let i = 0; i < answers.length; i++) {
    if (answers[i] !== null) answeredCount++;
  }
  scoreDisplay.textContent = answeredCount;
}

function updateProgress() {
  const percent = ((currentQuestion + 1) / quizQuestions.length) * 100;
  progressFill.style.width = percent + '%';
}

function showQuestion() {
  const question = quizQuestions[currentQuestion];
  questionNumber.textContent = 'Question ' + (currentQuestion + 1) + ' of ' + quizQuestions.length;
  questionText.textContent = question.question;
  optionsContainer.innerHTML = '';

  for (let i = 0; i < question.options.length; i++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option-btn';
    button.textContent = question.options[i];

    if (answers[currentQuestion] === i) {
      button.className += ' selected';
    }

    button.onclick = (function(index) {
      return function() {
        selectAnswer(index);
      };
    })(i);

    optionsContainer.appendChild(button);
  }

  prevBtn.disabled = currentQuestion === 0;
  nextBtn.textContent = currentQuestion === quizQuestions.length - 1 ? 'Submit' : 'Next';
  updateProgress();
}

function selectAnswer(index) {
  answers[currentQuestion] = index;
  updateScoreDisplay();

  const buttons = optionsContainer.querySelectorAll('.option-btn');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].className = 'option-btn';
    if (i === index) buttons[i].className += ' selected';
  }
}

function nextQuestion() {
  if (answers[currentQuestion] === null) {
    alert('Please select an answer before moving forward.');
    return;
  }

  if (currentQuestion === quizQuestions.length - 1) {
    finishQuiz();
  } else {
    currentQuestion++;
    showQuestion();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
}

function getScore() {
  return calculateScore(quizQuestions, answers);
}

function finishQuiz() {
  stopTimer();
  const score = getScore();
  finalScore.textContent = score;
  scoreMessage.textContent = getScoreMessage(score, quizQuestions.length);
  showScreen('results-screen');
}

function startTimer() {
  stopTimer();
  updateTimerDisplay();

  timerId = setInterval(function() {
    timeLeft--;
    if (timeLeft < 0) {
      stopTimer();
      timeoutScore.textContent = getScore();
      showScreen('timeout-screen');
    } else {
      updateTimerDisplay();
    }
  }, 1000);
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function resetQuiz() {
  currentQuestion = 0;
  timeLeft = 300;
  answers = initAnswers(quizQuestions.length);
  updateTimerDisplay();
  updateScoreDisplay();
}

function startQuiz() {
  resetQuiz();
  showQuestion();
  startTimer();
  showScreen('quiz-screen');
}

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', previousQuestion);
restartBtn.addEventListener('click', startQuiz);
timeoutRestartBtn.addEventListener('click', startQuiz);

document.addEventListener('DOMContentLoaded', function() {
  totalQuestionsDisplay.textContent = quizQuestions.length;
  updateTimerDisplay();
  showScreen('start-screen');
});
