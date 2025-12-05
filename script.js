// Get the textbox
const display = document.getElementById("display");

// Select all keys
const keys = document.querySelectorAll(".key");

// Add click event to every key
keys.forEach(key => {
    key.addEventListener("click", () => {

        let val = key.innerText.trim();

        // SPACE
        if (val === "SPACE" || key.id === "space") {
            display.value += " ";
            return;
        }

        // BACKSPACE
        if (val === "⌫" || key.id === "backspace") {
            display.value = display.value.slice(0, -1);
            return;
        }

        // ENTER
        if (val === "ENTER" || key.id === "enter") {
            display.value += "\n";
            return;
        }

        // Normal keys (letters, numbers, symbols)
        display.value += val;
    });
});
