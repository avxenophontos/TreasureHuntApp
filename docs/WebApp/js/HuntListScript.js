const appName = "CursedGold";
const challengeList = document.getElementById("challengeList");

//**********************************************************************************>
//Cookie Functions
function getCookie(cookieName) {
    let cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i].trim();
        if (cookie.startsWith(cookieName + "=")) {
            return cookie.substring(cookieName.length + 1);
        }
    }
    return "";
}

function deleteCookie(name) {
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;";
}

function checkSession() {
    let sessionUUID = getCookie("session");
    if (sessionUUID !== "") {
        fetch("https://codecyprus.org/th/api/score?session=" + sessionUUID)
            .then(response => response.json())
            .then(json => {
                if (json.status === "OK") {
                    if (json.completed === false && json.finished === false) {
                        let resume = confirm("An active session was found for " + json.player + ". Do you want to resume?");
                        if (resume === true) {
                            location.href = "questions.html";
                        } else {
                            deleteCookie("session");
                            alert("You can now start a new treasure hunt.");
                        }
                    } else {
                        deleteCookie("session");
                        alert("Your previous treasure hunt is no longer active. You can start a new one.");
                    }
                } else {
                    deleteCookie("session");
                    alert("Your previous session could not be found. Please start a new hunt.");
                }
            })
            .catch(error => {
                alert(error);
            });
    }
}

function setCookie(name, value, expiration) {

    let date = new Date();

    date.setTime(date.getTime() + (expiration * 24 * 60 * 60 * 1000));

    let expires = "expires=" + date.toUTCString();

    document.cookie = name + "=" + value + ";" + expires + ";path=/;";
}

//Hunt Table Function
function declareHunt(hunt) {

    let huntTable = document.createElement("table");
    huntTable.className = "huntTable";

    let hRow = document.createElement("tr");
    let heading = document.createElement("th");
    heading.className = "dHeading";

    heading.textContent = hunt.name;
    heading.colSpan = 2;

    hRow.appendChild(heading);
    huntTable.appendChild(hRow);
    return huntTable;
}

// Description Row Function
function declareDRow(huntTable, hunt) {
    let dRow = document.createElement("tr");
    let dHeading = document.createElement("th");
    dHeading.textContent = "Description";


    let dValue = document.createElement("td");
    dValue.textContent = hunt.description;


    dRow.appendChild(dHeading);
    dRow.appendChild(dValue);
    huntTable.appendChild(dRow);

}
function fetchStart(userName, huntUUID) {
    if (userName === "") {
        alert("Please enter a username.");
        return;
    }
    fetch("https://codecyprus.org/th/api/start?player=" + encodeURIComponent(userName) + "&app=" + encodeURIComponent(appName) + "&treasure-hunt-id=" + encodeURIComponent(huntUUID))        .then(response => response.json())
        .then(translatedJson => {
            if (translatedJson.status === "OK") {
                setCookie("session", translatedJson.session, 365)
                location.href = "questions.html";
            } else {
                alert(translatedJson.errorMessages);
            }
        })
        .catch(error => {
            alert(error);
        });
}

function huntArray(translatedJson) {
    const HuntArray = translatedJson.treasureHunts;
    for (let i= 0; i < HuntArray.length ; i++) {

        //Declare Hunt Table
        const hunt = HuntArray[i];
        let huntTable = declareHunt(HuntArray[i]);

        let TableID = ""
        for (let j = 0; j < i + 1; j++) {
            TableID += "i"
        }
        huntTable.classList.add(TableID);

        //Description ROw
        declareDRow(huntTable, hunt);

        //Join Row
        let jRow = document.createElement("tr");
        jRow.className = "dHeading1";

        let jCell = document.createElement("td");
        jCell.textContent = "Join Hunt";
        jCell.className= "button";

        jCell.addEventListener("click",function() {
            jCell.remove();
            let uRow = document.createElement("tr");
            let uCell = document.createElement("td");
            uCell.colSpan= 2;

            let userNameInput = document.createElement("input");
            userNameInput.type = "text";
            userNameInput.placeholder = "Please enter a username:"
            userNameInput.className= "userName";

            let uCellStart = document.createElement("button")
            uCellStart.textContent = "Start:"
            uCellStart.addEventListener("click", function() {
                let userName = userNameInput.value.trim();
                fetchStart(userName, hunt.uuid)
            })

            uCell.appendChild(userNameInput);
            uCell.appendChild(uCellStart);

            uRow.appendChild(uCell);
            huntTable.appendChild(uRow);
            })

        jRow.appendChild(jCell);
        huntTable.appendChild(jRow);

        challengeList.appendChild(huntTable);


    }
}

if (document.getElementById("challengeList")) {

    fetch("https://codecyprus.org/th/api/list?include-active")
        .then(response => response.json())
        .then(translatedJson => {
            console.log(translatedJson);
            huntArray(translatedJson);
        })
        .catch(error => {
            alert(error)
        });

    checkSession();
}
