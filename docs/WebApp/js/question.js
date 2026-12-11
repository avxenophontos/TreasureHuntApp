let requiresLocation = false;
let playerScore =0;
let QuestionNumber = 0;
let TotalQuestions= 0;

function showError(message) {
    alert(message)
}

function getCookie(cookieName) {
    let cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i].trim();

        if (cookie.startsWith(cookieName + "=")) {
            return cookie.substring(cookieName.length + 1)
        }
    }
    return ""
}

const sessionUUID = getCookie("session");


if (document.getElementById("questionArea")) {
    if (sessionUUID === "") {
        alert("No active session found.");
        window.location.href = "app.html";
    } else {
        getQuestion();
    }
}
function sendAnswer(answer) {
    fetch("https://codecyprus.org/th/api/answer?session=" + sessionUUID + "&answer=" + answer)
        .then(res => res.json())
        .then(json => {
            playerScore += parseInt(json.scoreAdjustment)
            if (json.correct === true) {
                document.getElementById("questionArea").innerHTML = "";
                document.getElementById("ResponseArea").innerHTML = "";
                document.getElementById("answerArea").innerHTML = "";
                document.getElementById("skipArea").innerHTML = "";
                document.getElementById("QuestionNumber").innerHTML = "";

                if (json.completed === false) {
                    getQuestion();
                } else {
                    getScore();
                    leaderboard();
                }

            } else {
                showError(json.message);
            }
        })
        .catch(error => {
            console.log(error);
            showError("Unable to submit your answer. Please check your internet connection.");
    });
}
function skipQuestion() {
    fetch("https://codecyprus.org/th/api/skip?session=" + sessionUUID)
        .then(res => res.json())
        .then(json => {
            playerScore += parseInt(json.scoreAdjustment)
            if (json.completed === false) {
                document.getElementById("ResponseArea").innerHTML = "";
                getQuestion();
            } else {
                document.getElementById(    "questionArea").innerHTML = "Hunt Completed!";
                document.getElementById("answerArea").innerHTML = "";
                document.getElementById("ResponseArea").innerHTML = "";
                document.getElementById("skipArea").innerHTML = "";
                document.getElementById("QuestionNumber").remove()

                getScore();
                leaderboard();
            }
        })
    .catch(error => {
        showError(error);
    })
}
function submitAnswer(answer) {
    if (requiresLocation === true) {
        locationFunction(answer);
    } else {
        sendAnswer(answer);
    }
}
function leaderboard() {
    fetch("https://codecyprus.org/th/api/leaderboard?session="+ sessionUUID +"&sorted&limit=5")
        .then(res => res.json())
        .then(json => {
            document.getElementById("playerScore").innerHTML = "";
            let leaderboard = document.getElementById("answerArea")

            let heading = document.createElement("h2");
            heading.textContent = "Leaderboard";
            leaderboard.appendChild(heading);

            for (let i = 0; i < json.leaderboard.length; i++) {
                let player = document.createElement("p");

                player.textContent = (i+1) + ". " + json.leaderboard[i].player + " - " + json.leaderboard[i].score + " points";
                leaderboard.appendChild(player);
            }
        })
        .catch(error => {
            showError(error);
        })
}
function skipSetup(){
    let skipArea = document.getElementById("skipArea");
    skipArea.innerHTML = "";

    let skip = document.createElement("button");
    skip.textContent = "Skip";
    skipArea.appendChild(skip);

    skip.addEventListener("click", function() {
        skipQuestion();
    });
}
function getScore() {

    fetch("https://codecyprus.org/th/api/score?session=" + sessionUUID)
        .then(res => res.json())
        .then(json => {
            console.log(json);

            let scoreArea = document.getElementById("answerArea");

            let scoreText = document.createElement("p");
            scoreText.textContent = "The score for player: " + json.player + " is " + json.score + " points";

            scoreArea.appendChild(scoreText);
        })
        .catch(error => {
            showError(error);
        });

}
function locationFunction(answer) {
    navigator.geolocation.getCurrentPosition(function(position) {
        let lat = position.coords.latitude;
        let long = position.coords.longitude;

        fetch("https://codecyprus.org/th/api/location?session=" + sessionUUID + "&latitude=" + lat + "&longitude=" + long)
            .then(res => res.json())
            .then(json => {
                if (json.status === "OK") {
                    sendAnswer(answer);
                } else {
                    showError(json.errorMessages);
                }
            })
            .catch(error => {
                showError(error);
            });

    }, function(error) {
        showError(error);
    });
}
function mcqQuestion(){
    console.log("MCQ Question");

    let answerArea = document.getElementById("answerArea");

    let optionA = document.createElement("button");
    optionA.textContent = "A";
    answerArea.appendChild(optionA);
    optionA.addEventListener("click", function() {
        submitAnswer("A");
    });

    let optionB = document.createElement("button");
    optionB.textContent = "B";
    answerArea.appendChild(optionB);
    optionB.addEventListener("click", function() {
        submitAnswer("B");
    });

    let optionC = document.createElement("button");
    optionC.textContent = "C";
    answerArea.appendChild(optionC);
    optionC.addEventListener("click", function() {
        submitAnswer("C");
    });

    let optionD = document.createElement("button");
    optionD.textContent = "D";
    answerArea.appendChild(optionD);
    optionD.addEventListener("click", function() {
        submitAnswer("D");
    });
}
function textQuestion(){
    console.log("Text Question");
    let answerArea = document.getElementById("answerArea");

    let text = document.createElement("textarea");
    text.placeholder = "Enter answer here: "
    answerArea.appendChild(text);

    let submitButton = document.createElement("button");
    submitButton.textContent = "Submit";
    answerArea.appendChild(submitButton);

    submitButton.addEventListener("click", function() {
        submitAnswer(text.value);
    });
}
function booleanQuestion(){

    console.log("Boolean Question");
    let answerArea = document.getElementById("answerArea");

    let optionA = document.createElement("button");
    optionA.textContent = "TRUE";
    answerArea.appendChild(optionA);
    optionA.addEventListener("click", function() {
        submitAnswer("TRUE");
    });

    let optionB = document.createElement("button");
    optionB.textContent = "FALSE";
    answerArea.appendChild(optionB);
    optionB.addEventListener("click", function() {
        submitAnswer("FALSE");
    });
}
function integerQuestion(){
    console.log("Integer Question");

    let answerArea = document.getElementById("answerArea");

    let integer = document.createElement("input");
    integer.placeholder = "Enter a number:";
    integer.type = "number"
    integer.step = "1"
    answerArea.appendChild(integer);


    let submitButton = document.createElement("button");
    submitButton.textContent = "Submit";
    answerArea.appendChild(submitButton);

    submitButton.addEventListener("click", function() {
        submitAnswer(integer.value);
    });
}
function numericQuestion(){
    console.log("Numeric Question");

    let answerArea = document.getElementById("answerArea");

    let number = document.createElement("input");
    number.placeholder = "Enter a number:";
    number.type = "number";
    answerArea.appendChild(number);

    let submitButton = document.createElement("button");
    submitButton.textContent = "Submit";
    answerArea.appendChild(submitButton);

    submitButton.addEventListener("click", function() {
        submitAnswer(number.value);
    });
}

function getQuestion() {
    document.getElementById("answerArea").innerHTML = "";
    document.getElementById("ResponseArea").innerHTML = "";
    document.getElementById("skipArea").innerHTML = "";
    fetch("https://codecyprus.org/th/api/question?session=" + sessionUUID)
        .then(res => res.json())
        .then(json => {
                console.log(json);
                document.getElementById("questionArea").innerHTML = json.questionText;

                requiresLocation = json.requiresLocation;
                QuestionNumber = json.currentQuestionIndex +1 ;
                TotalQuestions = json.numOfQuestions;

                document.getElementById("QuestionNumber").textContent="Question "+ QuestionNumber + " / " + TotalQuestions;
                switch (json.questionType) {
                    case "MCQ":
                        console.log("MCQ");
                        mcqQuestion();
                        break;
                    case "TEXT":
                        console.log("TEXT");
                        textQuestion();
                        break;
                    case "NUMERIC":
                        numericQuestion();
                        break;
                    case "BOOLEAN":
                        console.log("Boolean");
                        booleanQuestion();
                        break;
                    case "INTEGER":
                        console.log("INTEGER");
                        integerQuestion();
                        break;
                }
                document.getElementById(    "skipArea").innerHTML = "";
                if (json.canBeSkipped === true){
                    skipSetup();
                }
            }
        )
        .catch(error => {
            showError(error);
        });
}