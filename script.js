const display = document.getElementById("display");
const clickSound = document.getElementById("clickSound");

// Play button sound
function playSound() {
    clickSound.currentTime = 0;
    clickSound.play().catch(error => {
        console.log("Sound could not play:", error);
    });
}

// Add sound to all buttons
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", playSound);
});

// Calculator functions
function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLastCharacter() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

// Focus cursor on display when page loads
window.onload = function () {
    display.focus();
};