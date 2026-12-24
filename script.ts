type Question = {
  id: number;
  question: string;
  options: string[];
  correctanswer: number;
};

const q1: Question = {
  id: 1,
  question: "Which planet is known as the Red Planet?",
  options: ["Earth", "Mars", "Jupiter", "Venus"],
  correctanswer: 1,
};

const q2: Question = {
  id: 2,
  question: "What is the largest ocean on Earth?",
  options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
  correctanswer: 2,
};

const q3: Question = {
  id: 3,
  question: "Who invented the World Wide Web?",
  options: ["Bill Gates", "Steve Jobs", "Alan Turing", "Tim Berners-Lee"],
  correctanswer: 3,
};

const q4: Question = {
  id: 4,
  question: "What is the chemical symbol for gold?",
  options: ["Au", "Ag", "Fe", "Cu"],
  correctanswer: 0,
};

const q5: Question = {
  id: 5,
  question: "How many bits are in a byte?",
  options: ["4", "8", "16", "32"],
  correctanswer: 1,
};

let ansvals = [0, 0, 0, 0, 0];

const questions: Question[] = [q1, q2, q3, q4, q5];
const user_choices: (number | null)[] = [null, null, null, null, null];

let progress = document.getElementById("status");
let question_number = document.getElementById("question-number");
let question = document.getElementById("question");
let option1 = document.getElementById("option1");
let option2 = document.getElementById("option2");
let option3 = document.getElementById("option3");
let option4 = document.getElementById("option4");
let next = document.getElementById("next");
let prev = document.getElementById("prev");
let error = document.getElementById("error");
let results = document.getElementById("results");
let current = 0;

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
  if (error) {
    error.innerText = val;
  }
}

function showSuccess(val: string): void {
  if (results) {
    results.innerText = val;
  }
}

function updateQuestions(): void {
  if (progress) {
    progress.innerText = `${current + 1} of 5`;
  }
  if (question_number) {
    question_number.innerText = `${current + 1}. `;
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

  if (current == 4 && next) {
    next.innerText = "Submit"
  }

  const radios =
    document.querySelectorAll<HTMLInputElement>('input[name="ans"]');
  radios.forEach((radio) => {
    radio.checked = Number(radio.value) === user_choices[current];
  });
}

function onPrev(): void {
  if (current === 0) {
    showError("This is the first question, cant go back");
    return;
  }
  showError("");
  const ans = getAnswer();
  if (ans == null) {
    showError("Please select an answer");
    return;
  }
  ansvals[current] = ans == questions[current].correctanswer ? 1 : 0;
  user_choices[current] = ans;
  current -= 1;
  updateQuestions();
}

function onNext(): void {
  showError("");
  const ans = getAnswer();
  if (ans == null) {
    showError("Please select an answer");
    return;
  }

  ansvals[current] = ans === questions[current].correctanswer ? 1 : 0;
  user_choices[current] = ans;

  if (current === 4) {
    // const sum =
    showSuccess(`You got ${ansvals.reduce((a, b) => a + b, 0)} out of 5`);
    return;
  }

  current += 1;
  updateQuestions();
}

updateQuestions();
