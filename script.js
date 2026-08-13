const display = document.getElementById("display");
let formula = "";

function add(value){

    const operators = ["+", "-", "*", "/"];
    const lastChar = formula.slice(-1);
    const beforeLastChar = formula.slice(-2, -1);

    // ×や÷の直後の「-」はマイナスとして許可
    if (
        value === "-" &&
        (lastChar === "*" || lastChar === "/")
    ) {
        formula += value;
    }

    // 演算子を連続して押した場合
    else if (
        operators.includes(value) &&
        operators.includes(lastChar)
    ) {
        // ×や÷の直後の「-」以外は、最後の演算子を交換
        formula = formula.slice(0, -1) + value;
    }

    // 小数点
    else if (value === ".") {
        const lastNumber = formula.split(/[+\-*/]/).pop();

        // 演算子の直後なら「0.」にする
        if (lastNumber === "") {
            formula += "0.";
        }

        // すでに小数点があるなら入力しない
        else if (lastNumber.includes(".")) {
            return;
        }

        else {
            formula += ".";
        }
    }

    else {
        formula += value;
    }

    // 画面では * → ×、/ → ÷
    display.value = formula
        .replace(/\*/g, "×")
        .replace(/\//g, "÷");
}

function clearDisplay(){
    formula = "";
    display.value = "";
}

function calculate(){
    try {
        const result = eval(formula);

        // 0で割った場合
        if (result === Infinity || result === -Infinity) {
            display.value = "0では割れません！";
            formula = "";
            return;
        }

        display.value = result;
        formula = String(result);

    } catch {
        display.value = "Error";
        formula = "";
    }
}

function backspace(){
    formula = formula.slice(0, -1);

    display.value = formula
        .replace(/\*/g, "×")
        .replace(/\//g, "÷");
}