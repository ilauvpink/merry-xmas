function showQuestion(id) {
document.querySelectorAll(".question").forEach(function(question) {
        question.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

function nextQuestion(number) {
    showQuestion("question" + number);
}

function wrongAnswer() {
    showQuestion("wrong");
}

function goBack() {
    showQuestion("question2");
}

function checkFlower(answer) {
    const feedback = document.getElementById("flowerFeedback");

    if (answer === "Peony") {
        feedback.textContent = "You know me. ♡";

        setTimeout(function() {
            showQuestion("question5");
        }, 900);

    } else {
        wrongAnswer();
    }
}

function restart() {
    showQuestion("question1");
}

function leaveSite() {
    window.location.href = "https://www.google.com";
}