const quiz = [
  {
    question: "ما هي لغة البرمجة المستخدمة لبناء صفحات الويب؟",
    answers: [
      { text: "HTML", correct: true },
      { text: "Python", correct: false },
      { text: "C++", correct: false },
      { text: "Java", correct: false }
    ]
  },
  {
    question: "أي من هذه الألوان هو اللون الأساسي في RGB؟",
    answers: [
      { text: "أحمر", correct: true },
      { text: "وردي", correct: false },
      { text: "أزرق غامق", correct: false },
      { text: "بني", correct: false }
    ]
  },
  {
    question: "HTML هي اختصار ل؟",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Tech Machine Language", correct: false },
      { text: "Hyperlink Text Management", correct: false },
      { text: "Home Tool Markup Language", correct: false }
    ]
  },
  {
    question: "أي من هذه الخيارات يستخدم لتصميم واجهة المستخدم؟",
    answers: [
      { text: "CSS", correct: true },
      { text: "SQL", correct: false },
      { text: "Python", correct: false },
      { text: "C#", correct: false }
    ]
  }
];

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('nextBtn');
const resultEl = document.getElementById('result');

let currentIndex = 0;
let score = 0;

function showQuestion() {
  const currentQuestion = quiz[currentIndex];
  questionEl.textContent = currentQuestion.question;
  answersEl.innerHTML = '';
  currentQuestion.answers.forEach((answer, idx) => {
    const button = document.createElement('button');
    button.textContent = answer.text;
    button.onclick = () => selectAnswer(answer.correct, button);
    answersEl.appendChild(button);
  });
}

function selectAnswer(correct, button) {
  if (correct) {
    button.style.backgroundColor = '#4CAF50';
    score++;
  } else {
    button.style.backgroundColor = '#f44336';
  }

  Array.from(answersEl.children).forEach(btn => btn.disabled = true);
}

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < quiz.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.style.display = 'none';
  answersEl.style.display = 'none';
  nextBtn.style.display = 'none';
  resultEl.textContent = `لقد حصلت على ${score} من ${quiz.length} إجابة صحيحة!`;
}

showQuestion();
