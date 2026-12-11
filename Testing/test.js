
let unitTestButton = document.getElementById("unitTestButton");
let unitTestResults = document.getElementById("unitTestResults");

unitTestButton.onclick = function() {

    unitTestResults.innerHTML = "";

    let testsPassed = 0;
    let testsFailed = 0;

    // Create a temporary area for testing
    let testArea = document.createElement("div");
    testArea.id = "testArea";

    testArea.innerHTML = "<div id='challengeList'></div>" + "<div id='answerArea'></div>" + "<div id='skipArea'></div>";
    document.body.appendChild(testArea);

    // Test 1
    let hunt = {
        name: "Test Hunt",
        description: "Test Description",
        uuid: "123"
    };
    let huntTable = declareHunt(hunt);
    if (huntTable.querySelector("th").textContent === "Test Hunt") {
        addTestResult("Hunt table displays its name", true);
        testsPassed++;
    } else {
        addTestResult("Hunt table displays its name", false);
        testsFailed++;
    }

    // Test 2
    declareDRow(huntTable, hunt);
    if (huntTable.textContent.includes("Test Description")) {
        addTestResult("Hunt description is displayed", true);
        testsPassed++;
    } else {
        addTestResult("Hunt description is displayed", false);
        testsFailed++;
    }

    // Test 3
    setCookie("testSession", "12345", 1);
    if (getCookie("testSession") === "12345") {
        addTestResult("Session cookie can be saved and read", true);
        testsPassed++;
    } else {
        addTestResult("Session cookie can be saved and read", false);
        testsFailed++;
    }

    // Test 4
    deleteCookie("testSession");
    if (getCookie("testSession") === "") {
        addTestResult("Session cookie can be deleted", true);
        testsPassed++;
    } else {
        addTestResult("Session cookie can be deleted", false);
        testsFailed++;
    }

    // Test 5
    mcqQuestion();
    if (document.getElementById("answerArea").children.length === 4) {
        addTestResult("MC Question creates four answer buttons", true);
        testsPassed++;
    } else {
        addTestResult("MC Question creates four answer buttons", false);
        testsFailed++;
    }

    // Test 6
    document.getElementById("answerArea").innerHTML = "";
    booleanQuestion();
    if (document.getElementById("answerArea").children.length === 2) {
        addTestResult("Boolean question creates two answer buttons", true);
        testsPassed++;
    } else {
        addTestResult("Boolean question creates two answer buttons", false);
        testsFailed++;
    }

    // Test 7
    document.getElementById("answerArea").innerHTML = "";
    textQuestion();
    if (document.querySelector("#answerArea textarea")) {
        addTestResult("Text question creates a text area", true);
        testsPassed++;
    } else {
        addTestResult("Text question creates a text area", false);
        testsFailed++;
    }

    // Test 8
    document.getElementById("answerArea").innerHTML = "";
    numericQuestion();
    if (document.querySelector("#answerArea input[type='number']")) {
        addTestResult("Numeric question creates a number input", true);
        testsPassed++;
    } else {
        addTestResult("Numeric question creates a number input", false);
        testsFailed++;
    }

    // Test 9
    document.getElementById("answerArea").innerHTML = "";
    integerQuestion();
    if (document.querySelector("#answerArea input[type='number']") &&
        document.querySelector("#answerArea input").step === "1") {
        addTestResult("Integer question creates an integer input", true);
        testsPassed++;
    } else {
        addTestResult("Integer question creates an integer input", false);
        testsFailed++;
    }

    // Test 10
    skipSetup();
    if (document.querySelector("#skipArea button").textContent === "Skip") {
        addTestResult("Skip button is created", true);
        testsPassed++;
    } else {
        addTestResult("Skip button is created", false);
        testsFailed++;
    }

    // Remove temporary test area
    testArea.remove();

    let summary = document.createElement("p");

    summary.textContent = "Tests passed: " + testsPassed + " | Tests failed: " + testsFailed;
    unitTestResults.appendChild(summary);
};


// Display test results
function addTestResult(message, passed) {

    let result = document.createElement("p");

    if (passed === true) {
        result.textContent = message + " - PASS";
        result.className = "testResult pass";
    } else {
        result.textContent = message + " - FAIL";
        result.className = "testResult fail";
    }

    unitTestResults.appendChild(result);
}
