import { questions } from "./constants.type.js";
const userChoices = [null, null, null, null, null];
//============================
// DOM Elements
//============================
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
let checkButton = document.getElementById("check");
//============================
// Functions
//============================
function setText(element, text) {
    if (element) {
        element.innerText = text;
    }
}
function getAnswer() {
    const selected = document.querySelector('input[name="ans"]:checked');
    if (!selected) {
        return null;
    }
    return Number(selected.value);
}
//============================
// Event Handlers
//============================
function updateQuestions() {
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
    if (current != 4 && nextButton) {
        nextButton.innerText = "Next";
    }
    const radioButtons = document.querySelectorAll('input[name="ans"]');
    radioButtons.forEach((radio) => {
        radio.checked = Number(radio.value) === userChoices[current];
    });
}
function onPrev() {
    if (current === 0) {
        setText(errorHolder, "This is the first question, can't go back");
        return;
    }
    setText(errorHolder, "");
    setText(resultsHolder, "");
    const ans = getAnswer();
    if (ans == null) {
        setText(errorHolder, "Please select an answer");
        return;
    }
    setText(nextButton, "Next");
    userChoices[current] = ans;
    current -= 1;
    updateQuestions();
}
function onNext() {
    setText(errorHolder, "");
    setText(resultsHolder, "");
    const ans = getAnswer();
    if (ans == null) {
        setText(errorHolder, "Please select an answer");
        return;
    }
    userChoices[current] = ans;
    if (current === 4) {
        setText(progress, "");
        setText(resultsHolder, `You got ${userChoices.filter((v, i) => v === questions[i].correctAnswerIndex).length} out of 5`);
        return;
    }
    current += 1;
    updateQuestions();
}
function onCheck() {
    const ans = getAnswer();
    if (ans == null) {
        setText(errorHolder, "Please select an answer");
        return;
    }
    if (ans === questions[current].correctAnswerIndex && resultsHolder) {
        setText(errorHolder, "");
        setText(resultsHolder, "Correct");
    }
    else if (errorHolder) {
        setText(resultsHolder, "");
        setText(errorHolder, "Try Again!!!");
    }
}
//============================
// Event Listeners
//============================
prevButton?.addEventListener("click", onPrev);
nextButton?.addEventListener("click", onNext);
checkButton?.addEventListener("click", onCheck);
updateQuestions();
