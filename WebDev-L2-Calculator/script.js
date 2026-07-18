/* ==========================================
   Professional Calculator
   Author: Palak Meshram
   Internship: Oasis Infobyte Level 2
========================================== */

const display = document.getElementById("display");
const history = document.getElementById("history");

const buttons = document.querySelectorAll(".btn");

let expression = "";
let lastAnswer = "";

/* ===============================
      BUTTON EVENTS
================================ */

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value) {

            appendValue(value);

        }

        if (action) {

            performAction(action);

        }

    });

});

/* ===============================
      APPEND VALUE
================================ */

function appendValue(value) {

    if (display.value === "0" && value !== ".") {

        expression = value;

    }

    else {

        expression += value;

    }

    display.value = expression;

}

/* ===============================
      ACTIONS
================================ */

function performAction(action) {

    switch (action) {

        case "clear":

            expression = "";
            display.value = "0";
            history.textContent = "";

            break;

        case "backspace":

            expression = expression.slice(0, -1);

            display.value = expression || "0";

            break;

        case "equals":

            calculate();

            break;

    }

}

/* ===============================
      CALCULATE
================================ */

function calculate() {

    if (expression === "") return;

    try {

        const result = evaluateExpression(expression);

        history.textContent = expression + " =";

        display.value = formatNumber(result);

        expression = result.toString();

        lastAnswer = result;

    }

    catch {

        display.value = "Error";

        expression = "";

    }

}

/* ===============================
      FORMAT NUMBER
================================ */

function formatNumber(num) {

    if (!isFinite(num)) {

        return "Error";

    }

    return parseFloat(num.toFixed(10)).toString();

}

/* ===============================
   EXPRESSION EVALUATOR
   (Without eval())
================================ */

function evaluateExpression(exp) {

    exp = exp.replace(/%/g, "/100");

    const values = [];

    const operators = [];

    const precedence = {

        "+":1,
        "-":1,
        "*":2,
        "/":2

    };

    let number = "";

    for (let i = 0; i < exp.length; i++) {

        const char = exp[i];

        if ("0123456789.".includes(char)) {

            number += char;

        }

        else {

            values.push(parseFloat(number));

            number = "";

            while (

                operators.length &&
                precedence[operators[operators.length - 1]] >= precedence[char]

            ) {

                applyOperator(values, operators.pop());

            }

            operators.push(char);

        }

    }

    if (number !== "") {

        values.push(parseFloat(number));

    }

    while (operators.length) {

        applyOperator(values, operators.pop());

    }

    return values.pop();

}

/* ===============================
      APPLY OPERATOR
================================ */

function applyOperator(values, operator) {

    const b = values.pop();

    const a = values.pop();

    let result = 0;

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

            if (b === 0) {

                throw Error("Division by zero");

            }

            result = a / b;

            break;

    }

    values.push(result);

}

/* ===============================
      KEYBOARD SUPPORT
================================ */

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if ("0123456789".includes(key)) {

        appendValue(key);

    }

    if (["+", "-", "*", "/", "."].includes(key)) {

        appendValue(key);

    }

    if (key === "Enter") {

        event.preventDefault();

        calculate();

    }

    if (key === "Backspace") {

        expression = expression.slice(0, -1);

        display.value = expression || "0";

    }

    if (key === "Escape") {

        expression = "";

        display.value = "0";

        history.textContent = "";

    }

});