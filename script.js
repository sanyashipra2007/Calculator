
const result = document.getElementById("result");
const expression = document.getElementById("expression");

let firstNumber = null;
let operator = null;
let waitingForNumber = false;

function appendNumber(number) {

    if (result.value === "Error") {
        result.value = "0";
    }

    if (waitingForNumber) {
        result.value = number;
        waitingForNumber = false;
    } else {
        result.value = result.value === "0"
            ? number
            : result.value + number;
    }
}

function appendDecimal() {

    if (result.value === "Error") {
        result.value = "0";
    }

    if (waitingForNumber) {
        result.value = "0.";
        waitingForNumber = false;
        return;
    }

    if (!result.value.includes(".")) {
        result.value += ".";
    }
}

function chooseOperator(selectedOperator) {

    if (result.value === "Error") return;

    if (operator && !waitingForNumber) {
        calculate();
    }

    firstNumber = parseFloat(result.value);
    operator = selectedOperator;

    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    expression.textContent =
        firstNumber + " " + symbols[operator];

    waitingForNumber = true;
}

function calculate() {

    if (operator === null || firstNumber === null) return;

    const secondNumber = parseFloat(result.value);
    let answer;

    switch (operator) {

        case "+":
            answer = firstNumber + secondNumber;
            break;

        case "-":
            answer = firstNumber - secondNumber;
            break;

        case "*":
            answer = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                result.value = "Error";
                expression.textContent = "Cannot divide by zero";
                resetCalculation();
                return;
            }
            answer = firstNumber / secondNumber;
            break;
    }

    expression.textContent =
        firstNumber + " " + operator + " " + secondNumber + " =";

    result.value = Number(answer.toPrecision(10)).toString();

    resetCalculation();
    waitingForNumber = true;
}

function percentage() {

    if (result.value === "Error") return;

    result.value = (
        parseFloat(result.value) / 100
    ).toString();

    expression.textContent = "Percentage";
}

function deleteLast() {

    if (result.value === "Error") {
        clearDisplay();
        return;
    }

    if (waitingForNumber) return;

    result.value = result.value.length > 1
        ? result.value.slice(0, -1)
        : "0";
}

function clearDisplay() {

    result.value = "0";
    expression.textContent = "Ready to calculate";

    firstNumber = null;
    operator = null;
    waitingForNumber = false;
}

function resetCalculation() {
    firstNumber = null;
    operator = null;
}
