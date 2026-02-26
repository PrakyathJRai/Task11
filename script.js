const outputDiv = document.getElementById("output");

function clearOutput() {
    outputDiv.innerHTML = "";
}

function forLoop() {
    clearOutput();
    for (let i = 1; i <= 5; i++) {
        outputDiv.innerHTML += "For Loop Count: " + i + "<br>";
    }
}

function whileLoop() {
    clearOutput();
    let i = 1;
    while (i <= 5) {
        outputDiv.innerHTML += "While Loop Count: " + i + "<br>";
        i++;
    }
}

function doWhileLoop() {
    clearOutput();
    let i = 1;
    do {
        outputDiv.innerHTML += "Do While Count: " + i + "<br>";
        i++;
    } while (i <= 5);
}

function forOfLoop() {
    clearOutput();
    let fruits = ["Apple", "Banana", "Mango"];
    for (let fruit of fruits) {
        outputDiv.innerHTML += "Fruit: " + fruit + "<br>";
    }
}

function forInLoop() {
    clearOutput();
    let person = {name: "John", age: 25, city: "New York"};
    for (let key in person) {
        outputDiv.innerHTML += key + ": " + person[key] + "<br>";
    }
}

function breakExample() {
    clearOutput();
    for (let i = 1; i <= 10; i++) {
        if (i === 6) {
            break;
        }
        outputDiv.innerHTML += "Break Example Count: " + i + "<br>";
    }
}

function continueExample() {
    clearOutput();
    for (let i = 1; i <= 10; i++) {
        if (i === 5) {
            continue;
        }
        outputDiv.innerHTML += "Continue Example Count: " + i + "<br>";
    }
}

function nestedLoop() {
    clearOutput();
    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            outputDiv.innerHTML += `i=${i}, j=${j} <br>`;
        }
    }
}