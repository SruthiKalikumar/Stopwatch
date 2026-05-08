let startTime = 0;
let elapsedTime = 0;
let running = false;
let animationFrame;

// 🔵 Progress ring setup
const circle = document.querySelector(".progress-ring-circle");
const radius = 100;
const circumference = 2 * Math.PI * radius;

circle.style.strokeDasharray = circumference;
circle.style.strokeDashoffset = circumference;

// ⏱️ Format Time
function formatTime(ms) {
  let hrs = Math.floor(ms / 3600000);
  let mins = Math.floor((ms % 3600000) / 60000);
  let secs = Math.floor((ms % 60000) / 1000);
  let msPart = Math.floor((ms % 1000) / 10);

  return (
    String(hrs).padStart(2, '0') + ":" +
    String(mins).padStart(2, '0') + ":" +
    String(secs).padStart(2, '0') + ":" +
    String(msPart).padStart(2, '0')
  );
}

// 🔄 Update Time
function updateTime() {
  if (running) {
    elapsedTime = Date.now() - startTime;
    document.getElementById("display").innerText = formatTime(elapsedTime);

    let seconds = (elapsedTime / 1000) % 60;
    let percent = (seconds / 60) * 100;

    let offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    animationFrame = requestAnimationFrame(updateTime);
  }
}

// ▶️ Start
function start() {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsedTime;
    updateTime();
  }
}

// ⏸ Pause
function pause() {
  running = false;
  cancelAnimationFrame(animationFrame);
}

// 🔄 Reset
function reset() {
  running = false;
  cancelAnimationFrame(animationFrame);
  elapsedTime = 0;
  document.getElementById("display").innerText = "00:00:00:00";
  document.getElementById("laps").innerHTML = "";
  circle.style.strokeDashoffset = circumference;
}

// 🏁 Lap
function lap() {
  if (running) {
    let li = document.createElement("li");
    li.innerText = "Lap: " + formatTime(elapsedTime);
    document.getElementById("laps").appendChild(li);
  }
}

function toggleTheme() {
  document.body.classList.toggle("light");

  let btn = document.querySelector(".theme-toggle");

  if (document.body.classList.contains("light")) {
    btn.innerText = "☀️";
  } else {
    btn.innerText = "🌙";
  }
}