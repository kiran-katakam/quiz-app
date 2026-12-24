type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
};

const q1: Question = {
  id: 1,
  question: "Which planet is known as the Red Planet?",
  options: ["Earth", "Mars", "Jupiter", "Venus"],
  correctAnswerIndex: 1,
};

const q2: Question = {
  id: 2,
  question: "What is the largest ocean on Earth?",
  options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
  correctAnswerIndex: 2,
};

const q3: Question = {
  id: 3,
  question: "Who invented the World Wide Web?",
  options: ["Bill Gates", "Steve Jobs", "Alan Turing", "Tim Berners-Lee"],
  correctAnswerIndex: 3,
};

const q4: Question = {
  id: 4,
  question: "What is the chemical symbol for gold?",
  options: ["Au", "Ag", "Fe", "Cu"],
  correctAnswerIndex: 0,
};

const q5: Question = {
  id: 5,
  question: "How many bits are in a byte?",
  options: ["4", "8", "16", "32"],
  correctAnswerIndex: 1,
};

let selectedValues = [0, 0, 0, 0, 0];

const questions: Question[] = [q1, q2, q3, q4, q5];
const userChoices: (number | null)[] = [null, null, null, null, null];

let progress = document.getElementById("status");
let questionNumber = document.getElementById("question-number");
let question = document.getElementById("question");
let option1 = document.getElementById("option1");
let option2 = document.getElementById("option2");
let option3 = document.getElementById("option3");
let option4 = document.getElementById("option4");
let nextButton = document.getElementById("next");
let prevButton = document.getElementById("prev");
let errorHolder = document.getElementById("error");
let resultsHolder = document.getElementById("results");
let current = 0;
let checkButton = document.getElementById("check")

function getAnswer(): number | null {
  const selected = document.querySelector<HTMLInputElement>(
    'input[name="ans"]:checked',
  );

  if (!selected) {
    return null;
  }

  return Number(selected.value);
}

function showError(val: string): void {
  if (errorHolder) {
    errorHolder.innerText = val;
  }
}

function showResults(val: string): void {
  if (resultsHolder) {
    resultsHolder.innerText = val;
  }
}

function updateQuestions(): void {
  if (progress) {
    progress.innerText = `${current + 1} of 5`;
  }
  if (questionNumber) {
    questionNumber.innerText = `${current + 1}. `;
  }

  if (question) {
    question.innerText = questions[current].question;
  }

  if (option1) {
    option1.innerText = questions[current].options[0];
  }
  if (option2) {
    option2.innerText = questions[current].options[1];
  }
  if (option3) {
    option3.innerText = questions[current].options[2];
  }
  if (option4) {
    option4.innerText = questions[current].options[3];
  }

  if (current == 4 && nextButton) {
    nextButton.innerText = "Submit";
  }

  const radioButtons =
    document.querySelectorAll<HTMLInputElement>('input[name="ans"]');
  radioButtons.forEach((radio) => {
    radio.checked = Number(radio.value) === userChoices[current];
  });
}

function onPrev(): void {
  if (current === 0) {
    showError("This is the first question, cant go back");
    return;
  }
  showError("");
  showResults("")
  const ans = getAnswer();
  if (ans == null) {
    showError("Please select an answer");
    return;
  }
  selectedValues[current] =
    ans == questions[current].correctAnswerIndex ? 1 : 0;
  userChoices[current] = ans;
  current -= 1;
  updateQuestions();
}

function onNext(): void {
  showError("");
  showResults("")
  const ans = getAnswer();
  if (ans == null) {
    showError("Please select an answer");
    return;
  }

  selectedValues[current] =
    ans === questions[current].correctAnswerIndex ? 1 : 0;
  userChoices[current] = ans;

  if (current === 4) {
    showResults(
      `You got ${selectedValues.reduce((a, b) => a + b, 0)} out of 5`,
    );
    return;
  }

  current += 1;
  updateQuestions();
}

function onCheck(): void {
  const ans = getAnswer();
  if (ans == null) {
    showError("Please select an answer");
    return;
  }
  if (ans === questions[current].correctAnswerIndex && resultsHolder) {
    showError("")
    resultsHolder.innerText = "Correct"
  } else if (errorHolder) {
    showResults("")
    errorHolder.innerText = "Try Again"
  }
}

prevButton?.addEventListener("click", onPrev)
nextButton?.addEventListener("click", onNext)
checkButton?.addEventListener("click", onCheck)

updateQuestions();
