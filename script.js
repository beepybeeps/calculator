const display = document.getElementById("display");

let currentInput = "";

function updateDisplay() {
    display.textContent = currentInput || "0";
}

// Number buttons
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (
            button.id !== "clear" &&
            button.id !== "delete" &&
            button.id !== "equal"
        ) {

            // Convert display symbols to JS operators
            if (value === "×") {
                currentInput += "*";
            } else if (value === "÷") {
                currentInput += "/";
            } else {
                currentInput += value;
            }

            updateDisplay();
        }
    });
});

// Clear
document.getElementById("clear").addEventListener("click", () => {
    currentInput = "";
    updateDisplay();
});

// Delete
document.getElementById("delete").addEventListener("click", () => {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
});

// Equal
document.getElementById("equal").addEventListener("click", () => {
    try {
        currentInput = eval(currentInput).toString();
        updateDisplay();
    } catch {
        display.textContent = "Error";
        currentInput = "";
    }
});

updateDisplay();