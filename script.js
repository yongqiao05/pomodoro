const timeDisplay = document.querySelector("#time");
const modeDisplay = document.querySelector("#mode");
const messageDisplay = document.querySelector("#message");

const startButton = document.querySelector("#start");
const pauseButton = document.querySelector("#pause");
const resetButton = document.querySelector("#reset");

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

let isFocus = true;
let remainingSeconds = FOCUS_SECONDS;
let timerId = null;

function showTime() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  timeDisplay.textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function startTimer() {
  if (timerId !== null) return;

  messageDisplay.textContent = "計時中，加油！";

  timerId = setInterval(() => {
    remainingSeconds -= 1;
    showTime();

    if (remainingSeconds <= 0) {
      clearInterval(timerId);
      timerId = null;

      isFocus = !isFocus;
      remainingSeconds = isFocus ? FOCUS_SECONDS : BREAK_SECONDS;

      modeDisplay.textContent = isFocus ? "專注時間" : "休息時間";
      messageDisplay.textContent = isFocus
        ? "休息結束，準備開始下一輪。"
        : "專注完成，按「開始」進入休息。";

      showTime();
    }
  }, 1000);
}

function pauseTimer() {
  if (timerId === null) return;

  clearInterval(timerId);
  timerId = null;
  messageDisplay.textContent = "已暫停，準備好再繼續。";
}

function resetTimer() {
  clearInterval(timerId);
  timerId = null;
  isFocus = true;
  remainingSeconds = FOCUS_SECONDS;

  modeDisplay.textContent = "專注時間";
  messageDisplay.textContent = "準備好就開始一輪專注。";
  showTime();
}

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);

showTime();
