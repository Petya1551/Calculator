VANTA.FOG({
    el: "#vanta-bg", // This ID must match the div above
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.00,
    minWidth: 200.00
});

const displaySum = document.getElementById("calcSum");

for (let i = 0; i < 10; i++) {
    document.getElementById("but" + i).addEventListener("click", function () {
        appendToSum(i);
    });
}

document.getElementById("butX").addEventListener("click", function () {
    appendToSum("*");
});

document.getElementById("butMin").addEventListener("click", function () {
    appendToSum("-");
});

document.getElementById("butPlus").addEventListener("click", function () {
    appendToSum("+");
});

document.getElementById("butDiv").addEventListener("click", function () {
    appendToSum("/");
});

document.getElementById("butPerc").addEventListener("click", function () {
    appendToSum("%");
});

let insertOpeParen = true;
document.getElementById("butBracks").addEventListener("click", function () {
    if (insertOpeParen) {
        appendToSum("(");
    } else {
        appendToSum(")");
    }
    insertOpeParen = !insertOpeParen;
});

document.getElementById("butDot").addEventListener("click", function () {
    appendToSum(".");
});

document.getElementById("butDel").addEventListener("click", function () {
    let current = displaySum.textContent;
    displaySum.textContent = current.slice(0, -1);
    if (!displaySum.textContent.trim()) {
    displaySum.textContent = "0";
}
});

document.getElementById("butAC").addEventListener('click', function () {
    const buttonsToDisable = document.querySelectorAll('.innerButs, .outerButs');
    buttonsToDisable.forEach(button => {
        button.disabled = false;
        button.style.cursor = 'pointer';
        button.style.opacity = '1';
    });

    displaySum.textContent = "0";
});

document.getElementById("butEquals").addEventListener("click", function () {
    try {
        const result = eval(displaySum.textContent);
        displaySum.textContent = result;

        const buttonsToDisable = document.querySelectorAll('.innerButs, .outerButs');
        buttonsToDisable.forEach(button => {
            button.disabled = true;
            button.style.cursor = 'not-allowed'; 
            button.style.opacity = '0.6';        
        });
    } catch (error) {
        displaySum.textContent = "Error";
    }
});

function appendToSum(value) {
    if (displaySum.textContent === "0") {
        displaySum.textContent = value;
    }
    else {
        displaySum.textContent += value;
    }
}
