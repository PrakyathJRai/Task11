function getOutputDiv() {
    return document.getElementById("output");
}

function clearOutput() {
    getOutputDiv().innerHTML = "";
}

function getNumber() {
    return parseInt(document.getElementById("numberInput").value);
}

function getArray() {
    let input = document.getElementById("arrayInput").value;
    return input.split(",").map(item => item.trim());
}

function getTableSize() {
    return parseInt(document.getElementById("tableSize").value);
}

// For Loop
function forLoop() {
    clearOutput();
    let n = getNumber();

    if (isNaN(n)) {
        getOutputDiv().innerHTML = "Please enter a valid number.";
        return;
    }

    for (let i = 1; i <= n; i++) {
        getOutputDiv().innerHTML += "For Loop: " + i + "<br>";
    }
}

// While Loop
function whileLoop() {
    clearOutput();
    let n = getNumber();

    if (isNaN(n)) {
        getOutputDiv().innerHTML = "Please enter a valid number.";
        return;
    }

    let i = 1;
    while (i <= n) {
        getOutputDiv().innerHTML += "While Loop: " + i + "<br>";
        i++;
    }
}

// Do While Loop
function doWhileLoop() {
    clearOutput();
    let n = getNumber();

    if (isNaN(n)) {
        getOutputDiv().innerHTML = "Please enter a valid number.";
        return;
    }

    let i = 1;
    do {
        getOutputDiv().innerHTML += "Do While Loop: " + i + "<br>";
        i++;
    } while (i <= n);
}

// For...of Loop
function forOfLoop() {
    clearOutput();
    let arr = getArray();

    if (!arr[0]) {
        getOutputDiv().innerHTML = "Please enter array values.";
        return;
    }

    for (let item of arr) {
        getOutputDiv().innerHTML += "Item: " + item + "<br>";
    }
}

// For...in Loop
function forInLoop() {
    clearOutput();
    let arr = getArray();

    if (!arr[0]) {
        getOutputDiv().innerHTML = "Please enter array values.";
        return;
    }

    let obj = {};
    arr.forEach((value, index) => {
        obj["key" + (index + 1)] = value;
    });

    for (let key in obj) {
        getOutputDiv().innerHTML += key + " : " + obj[key] + "<br>";
    }
}

// Break Example
function breakExample() {
    clearOutput();
    let n = getNumber();

    if (isNaN(n)) {
        getOutputDiv().innerHTML = "Please enter a valid number.";
        return;
    }

    for (let i = 1; i <= n; i++) {
        if (i === 5) {
            getOutputDiv().innerHTML += "Loop stopped at 5 (Break executed)<br>";
            break;
        }
        getOutputDiv().innerHTML += i + "<br>";
    }
}

// Continue Example
function continueExample() {
    clearOutput();
    let n = getNumber();

    if (isNaN(n)) {
        getOutputDiv().innerHTML = "Please enter a valid number.";
        return;
    }

    for (let i = 1; i <= n; i++) {
        if (i === 5) {
            getOutputDiv().innerHTML += "Skipped 5 (Continue executed)<br>";
            continue;
        }
        getOutputDiv().innerHTML += i + "<br>";
    }
}

// Nested Loop
function nestedLoop() {
    clearOutput();
    let size = getTableSize();

    if (isNaN(size)) {
        getOutputDiv().innerHTML = "Enter valid table size.";
        return;
    }

    for (let i = 1; i <= size; i++) {
        for (let j = 1; j <= size; j++) {
            getOutputDiv().innerHTML += i + " x " + j + " = " + (i * j) + "<br>";
        }
        getOutputDiv().innerHTML += "<hr>";
    }
}