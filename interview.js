const questions = [

    "Tell me about yourself.",

    "Why do you want to become a software developer?",

    "Explain one project that you have worked on.",

    "What are your strengths and weaknesses?",

    "Where do you see yourself in the next five years?"

];


let currentQuestion = 0;

let answers = [];

let timeLeft = 120;

let timerInterval;


const role =
    localStorage.getItem("selectedRole")
    || "Software Developer";


document.getElementById(
    "roleTitle"
).innerText = role;


function loadQuestion() {

    document.getElementById(
        "questionText"
    ).innerText =
        questions[currentQuestion];


    document.getElementById(
        "questionNumber"
    ).innerText =
        `${currentQuestion + 1} / ${questions.length}`;


    const progress =
        ((currentQuestion + 1)
            / questions.length) * 100;


    document.getElementById(
        "progressText"
    ).innerText =
        Math.round(progress) + "%";


    document.getElementById(
        "progressBar"
    ).style.width =
        progress + "%";


    document.getElementById(
        "answerBox"
    ).value = "";


    updateWordCount();


    resetTimer();

}


function resetTimer() {

    clearInterval(timerInterval);

    timeLeft = 120;

    updateTimer();


    timerInterval =
        setInterval(
            function () {

                timeLeft--;

                updateTimer();


                if (timeLeft <= 0) {

                    clearInterval(
                        timerInterval
                    );

                    nextQuestion();

                }

            },
            1000
        );

}


function updateTimer() {

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;


    document.getElementById(
        "timer"
    ).innerText =
        String(minutes).padStart(2, "0")
        + ":"
        +
        String(seconds).padStart(2, "0");

}


function updateWordCount() {

    const text =
        document.getElementById(
            "answerBox"
        ).value.trim();


    const words =
        text
            .split(/\s+/)
            .filter(Boolean)
            .length;


    document.getElementById(
        "wordCount"
    ).innerText =
        words + " words";

}


function nextQuestion() {

    const answer =
        document.getElementById(
            "answerBox"
        ).value.trim();


    answers.push({

        question:
            questions[currentQuestion],

        answer: answer

    });


    currentQuestion++;


    if (
        currentQuestion >=
        questions.length
    ) {

        finishInterview();

        return;

    }


    loadQuestion();

}


function skipQuestion() {

    answers.push({

        question:
            questions[currentQuestion],

        answer: "Skipped"

    });


    currentQuestion++;


    if (
        currentQuestion >=
        questions.length
    ) {

        finishInterview();

        return;

    }


    loadQuestion();

}


function finishInterview() {

    clearInterval(timerInterval);


    let answeredCount =
        answers.filter(
            item =>
                item.answer !== ""
                &&
                item.answer !== "Skipped"
        ).length;


    let score =
        Math.round(
            answeredCount /
            questions.length *
            100
        );


    if (score === 0) {

        score = 20;

    }


    localStorage.setItem(
        "lastInterviewScore",
        score
    );


    localStorage.setItem(
        "lastInterviewRole",
        role
    );


    localStorage.setItem(
        "lastInterviewAnswers",
        JSON.stringify(answers)
    );


    document.querySelector(
        ".question-card"
    ).innerHTML = `

        <div class="result-box">

            <div class="result-icon">
                🎉
            </div>

            <h1>
                Interview Completed!
            </h1>

            <p>
                Great job! Your practice interview
                has been completed.
            </p>

            <div class="result-score">
                ${score}%
            </div>

            <p>
                Role:
                <strong>${role}</strong>
            </p>

            <div class="interview-buttons">

                <button
                    class="btn btn-outline"
                    onclick="location.href='dashboard.html'">

                    Dashboard

                </button>

                <button
                    class="btn btn-primary"
                    onclick="location.reload()">

                    Practice Again

                </button>

            </div>

        </div>

    `;

}


document
    .getElementById("answerBox")
    .addEventListener(
        "input",
        updateWordCount
    );


document
    .getElementById("nextBtn")
    .addEventListener(
        "click",
        nextQuestion
    );


document
    .getElementById("skipBtn")
    .addEventListener(
        "click",
        skipQuestion
    );


loadQuestion();