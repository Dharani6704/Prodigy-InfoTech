let [hours, minutes, seconds] = [0, 0, 0];
let timer = null;

function updateDisplay() {
  document.getElementById('display').innerText =
    `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function stopwatch() {
  seconds++;
  if (seconds == 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes == 60) {
    minutes = 0;
    hours++;
  }
  updateDisplay();
}

function startStop() {
  if (timer) {
    clearInterval(timer);
    timer = null;
    event.target.innerText = "Start";
  } else {
    timer = setInterval(stopwatch, 1000);
    event.target.innerText = "Pause";
  }
}

function reset() {
  clearInterval(timer);
  [hours, minutes, seconds] = [0, 0, 0];
  timer = null;
  updateDisplay();
  document.querySelector(".buttons button:first-child").innerText = "Start";
  document.getElementById("laps").innerHTML = "";
}

function recordLap() {
  if (hours === 0 && minutes === 0 && seconds === 0) return;
  const lapTime = document.getElementById("display").innerText;
  const lap = document.createElement("li");
  lap.innerText = `Lap: ${lapTime}`;
  document.getElementById("laps").appendChild(lap);
}
