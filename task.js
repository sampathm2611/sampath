const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Markup Language", correct: false },
      { text: "Hyper Tool Multi Language", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Colorful Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style Sheets", correct: false },
      { text: "Creative Style Sheets", correct: false }
    ]
  },
  {
    question: "What does JS stand for?",
    answers: [
      { text: "Java Style", correct: false },
      { text: "Just Script", correct: false },
      { text: "JavaScript", correct: true },
      { text: "Jumbo Style", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    answers: [
      { text: "<h6>", correct: false },
      { text: "<heading>", correct: false },
      { text: "<head>", correct: false },
      { text: "<h1>", correct: true }
    ]
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    answers: [
      { text: "<script>", correct:false},
      { text: "<style>", correct:true},
      { text: "<css>", correct:false}
    ]


  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerText = "Next";
  resultContainer.classList.add("hide");
  document.getElementById("question-container").classList.remove("hide");
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(button, answer.correct));
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  answerButtons.innerHTML = "";
}

function selectAnswer(button, correct) {
  if (correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  Array.from(answerButtons.children).forEach(btn => {
    btn.disabled = true;
    if (questions[currentQuestionIndex].answers.find(a => a.text === btn.innerText).correct) {
      btn.classList.add("correct");
    }
  });

  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("question-container").classList.add("hide");
  resultContainer.classList.remove("hide");
  scoreElement.innerText = `You scored ${score} out of ${questions.length}!`;
}

restartButton.addEventListener("click", startQuiz);

startQuiz();
// const apiKey = "YOUR_API_KEY"; // 🔹 Replace with your OpenWeatherMap API key
// const searchBtn = document.getElementById("search-btn");
// const cityInput = document.getElementById("city-input");
// const cityName = document.getElementById("city-name");
// const weatherIcon = document.getElementById("weather-icon");
// const temperature = document.getElementById("temperature");
// const description = document.getElementById("description");
// const humidity = document.getElementById("humidity");
// const errorMessage = document.getElementById("error-message");
// const weatherInfo = document.getElementById("weather-info");

// searchBtn.addEventListener("click", () => {
//   const city = cityInput.value.trim();
//   if (city === "") {
//     errorMessage.textContent = "Please enter a city name!";
//     weatherInfo.style.display = "none";
//     return;
//   }
//   getWeather(city);
// });

// async function getWeather(city) {
//   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error("City not found");
//     }
//     const data = await response.json();
//     showWeather(data);
//   } catch (error) {
//     errorMessage.textContent = error.message;
//     weatherInfo.style.display = "none";
//   }
// }

// function showWeather(data) {
//   errorMessage.textContent = "";
//   weatherInfo.style.display = "block";

//   cityName.textContent = `${data.name}, ${data.sys.country}`;
//   temperature.textContent = `🌡️ ${data.main.temp}°C`;
//   description.textContent = `☁️ ${data.weather[0].description}`;
//   humidity.textContent = `💧 Humidity: ${data.main.humidity}%`;

//   const iconCode = data.weather[0].icon;
//   weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
// }