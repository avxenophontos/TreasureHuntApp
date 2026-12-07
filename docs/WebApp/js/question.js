/*
Question
 */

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

function submitAnswer(answer) {
    fetch("https://codecyprus.org/th/api/answer?session=" + sessionUUID + "&answer=" + answer)
        .then(res => res.json())
        .then(json => {
            if (json.correct === true) {

                if (json.completed === false) {
                    document.getElementById("answerArea").innerHTML = "";
                    getQuestion();
                }

            } else {
                document.getElementById("ResponseArea").textContent = json.message;

            }
        });
    submitAnswer.className="submit_button";
}
function skipQuestion() {
    fetch("https://codecyprus.org/th/api/skip?session=" + sessionUUID)
        .then(res => res.json())
        .then(json => {
            getQuestion();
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
        });
    getScore.className="get_score";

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
    fetch("https://codecyprus.org/th/api/question?session=" + sessionUUID)
        .then(res => res.json())
        .then(json => {
                console.log(json);
                document.getElementById("questionArea").innerHTML = json.questionText;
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
                if (json.canBeSkipped === true){
                    skipSetup();
                }
            }
        )
}
getQuestion();