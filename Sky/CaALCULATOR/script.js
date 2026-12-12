let display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let resultShown = false;


// Display numbers

function appendNumber(number) {

    if (resultShown) {
        display.value = "0";
        resultShown = false;
    }

    if (display.value === "Error") {
        display.value = "0";
    }

    if (number === "." && display.value.includes(".")) {
        return;
    }

    if (display.value === "0" && number !== ".") {
        display.value = number;
    }

    else {
        display.value += number;
    }

}


// Select operator

function chooseOperator(op) {

    if (display.value === "Error") return;

    if (operator !== "" && !resultShown) {
        calculate();
    }

    firstNumber = display.value;

    operator = op;

    display.value = "0";

    resultShown = false;

}


// Calculate result

function calculate() {

    if (operator === "" || display.value === "Error") {
        return;
    }

    secondNumber = display.value;

    let a = Number(firstNumber);
    let b = Number(secondNumber);

    let result;

    switch (operator) {

        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            result = b === 0 ? "Error" : a / b;
            break;

        case "%":
            result = a % b;
            break;

    }

    display.value = result === "Error"
        ? "Error"
        : String(Number(result.toPrecision(12)));

    firstNumber = display.value;

    operator = "";

    resultShown = true;

}


// Clear display

function clearDisplay() {

    display.value = "0";

    firstNumber = "";

    secondNumber = "";

    operator = "";

    resultShown = false;

}


// Delete last digit

function deleteNumber() {

    if (resultShown || display.value === "Error") {
        display.value = "0";
        resultShown = false;
        return;
    }

    display.value = display.value.slice(0, -1);

    if (display.value === "" || display.value === "-") {
        display.value = "0";
    }

}