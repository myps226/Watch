let minutes = 0, seconds = 0, milliseconds = 0;
let intervalId;
let running = false;

const display = document.getElementById("display");
const loops = document.getElementById("loops");

function updateDisplay() {
    let m = minutes.toString().padStart(2, "0");
    let s = seconds.toString().padStart(2, "0");
    let ms = milliseconds.toString().padStart(2, "0");
    display.textContent = `${m}:${s}:${ms}`;
}

function startTimer() {
    if (running) return; // prevent multiple intervals
    running = true;
    intervalId = setInterval(() => {
        milliseconds++;
        if (milliseconds === 100) {
            milliseconds = 0;
            seconds++;
        }
        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }
        updateDisplay();
    }, 10); // every 10ms
}

function pauseTimer() {
    clearInterval(intervalId);
    running = false;
}

function stopTimer() {
    clearInterval(intervalId);
    running = false;
    minutes = 0; seconds = 0; milliseconds = 0;
    updateDisplay();
}

function loopTime() {
    const li = document.createElement("li");
    li.textContent = display.textContent;
    loops.appendChild(li);
}

document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("stop").addEventListener("click", stopTimer);
document.getElementById("loop").addEventListener("click", loopTime);
