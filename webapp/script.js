let num1, num2, correctAnswer;
let score = 0;
let timeLeft = 10;
let timer;

function startTimer() {
    timeLeft = 10;
    document.getElementById("timer").textContent = timeLeft;

    let circle = document.querySelector("circle");
    circle.style.strokeDashoffset = 0;

    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;

        // Animate circle
        let percentage = (10 - timeLeft) / 10;
        circle.style.strokeDashoffset = percentage * 315;

        if (timeLeft <= 0) {
            clearInterval(timer);
            document.getElementById("feedback").textContent = "Time's Up!";
            document.getElementById("feedback").style.color = "#ff4d6d";
            generateQuestion();
        }
    }, 1000);
}

function updateProgress() {
    let bar = document.getElementById("progress-bar");
    let percentage = Math.min(score * 10, 100);
    bar.style.width = percentage + "%";
}

function generateQuestion() {
    num2 = Math.floor(Math.random() * 10) + 1;
    let multiplier = Math.floor(Math.random() * 10) + 1;
    num1 = num2 * multiplier;

    correctAnswer = num1 / num2;

    document.getElementById("question").textContent =
        `What is ${num1} ÷ ${num2}?`;

    startTimer();
}

function checkAnswer() {
    let userAnswer = parseInt(document.getElementById("answer").value);

    if (userAnswer === correctAnswer) {
        document.getElementById("feedback").textContent = "Correct! 🎉";
        document.getElementById("feedback").style.color = "#4CAF50";
        score++;
        updateProgress();
    } else {
        document.getElementById("feedback").textContent = "Wrong 😢";
        document.getElementById("feedback").style.color = "#ff4d6d";
    }

    document.getElementById("score").textContent = "Score: " + score;
    document.getElementById("answer").value = "";

    generateQuestion();
}

generateQuestion();
