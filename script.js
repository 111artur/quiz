let questions = [
  {
    question: "Сколько минут в часе?",
    answers: ["60", "10", "600", "3600"],
    correct: "60",
    current: "",
  },
  {
    question: "Что из этого является планетой Солнечной системы?",
    answers: ["Сириус", "Венера", "Полярная звезда", "Солнце"],
    correct: "Венера",
    current: "",
  },
  {
    question: "Какой океан самый большой?",
    answers: ["Атлантический", "Индийский", "Тихий", "Северный-Ледовитый"],
    correct: "Тихий",
    current: "",
  },
  {
    question: "Как называется столица Франции?",
    answers: ["Париж", "Лондон", "Сен-тропе", "Мадрид"],
    correct: "Париж",
    current: "",
  },
];

let mainDiv = document.querySelector(".question");
let questionContent = document.querySelector(".question-text");
let answers = document.querySelectorAll(".answer-text");
let answersContainer = document.querySelector(".answers");
let buttonsContainer = document.querySelector(".buttons");
let inputs = document.querySelectorAll(".answer");
let next = document.querySelector(".next");
let back = document.querySelector(".back");
let number = 1;
let correctAnswers = 0;

questionContent.textContent = questions[number - 1]["question"];
for (let i = 0; i < answers.length; i++) {
  answers[i].textContent = questions[number - 1]["answers"][i];
}

next.addEventListener("click", () => {
  if (number != questions.length) {
    for (let i = 0; i < inputs.length; i++) {
      if (inputs[i].checked) {
        questions[number - 1]["current"] = answers[i].textContent;
        inputs[i].checked = false;
        break;
      }
    }
    number++;
    questionContent.textContent = questions[number - 1]["question"];
    for (let i = 0; i < answers.length; i++) {
      answers[i].textContent = questions[number - 1]["answers"][i];
    }
    for (let i = 0; i < inputs.length; i++) {
      if (
        questions[number - 1]["current"] == questions[number - 1]["answers"][i]
      ) {
        inputs[i].checked = true;
      }
    }
  } else {
    for (let i = 0; i < inputs.length; i++) {
      if (inputs[i].checked) {
        questions[number - 1]["current"] = answers[i].textContent;
        inputs[i].checked = false;
        break;
      }
    }
    for (let i = 0; i < questions.length; i++) {
      if (questions[i]["correct"] == questions[i]["current"]) correctAnswers++;
    }
    console.log(questions);
    questionContent.remove();
    answersContainer.remove();
    buttonsContainer.remove();
    let results = document.createElement("h2");
    if (correctAnswers == questions.length)
      results.textContent = "Поздравляем! ";
    else results.textContent = "Попробуйте еще раз! ";
    results.textContent += `Ваш результат ${correctAnswers}/${questions.length} `;
    results.classList.add("results");
    mainDiv.appendChild(results);
  }
});

back.addEventListener("click", () => {
  if (number != 1) {
    number--;
    questionContent.textContent = questions[number - 1]["question"];
    for (let i = 0; i < answers.length; i++) {
      answers[i].textContent = questions[number - 1]["answers"][i];
    }
    for (let i = 0; i < inputs.length; i++) {
      if (
        questions[number - 1]["current"] == questions[number - 1]["answers"][i]
      ) {
        inputs[i].checked = true;
      }
    }
  }
});
