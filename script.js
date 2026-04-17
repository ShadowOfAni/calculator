let current = "";
let result = document.getElementById("result");
let history = document.getElementById("history");

function press(value) {
    current += value;
    result.innerText = current;
}

function clearAll() {
    current = "";
    result.innerText = "0";
    history.innerText = "";
}

function backspace() {
    current = current.slice(0, -1);
    result.innerText = current || "0";
}

function calculate() {
    try {
        history.innerText = current;
        current = eval(current).toString();
        result.innerText = current;
    } catch {
        result.innerText = "Error";
    }
}

function toggleSign() {
    if (current) {
        if (current.startsWith("-")) {
            current = current.slice(1);
        } else {
            current = "-" + current;
        }
        result.innerText = current;
    }
}