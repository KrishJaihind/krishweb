let rate = 35;
let days = 0;

var dayButtons = document.querySelectorAll(".day-selector li");
var costDisplay = document.getElementById("calculated-cost");

dayButtons.forEach(function(day) {
  day.addEventListener("click", function() {
    if (!day.classList.contains("clicked")) {
      day.classList.add("clicked");
      days++;
    } else {
      day.classList.remove("clicked");
      days--;
    }
    calculate();
  });
});

document.getElementById("clear-button").addEventListener("click", function() {
  dayButtons.forEach(function(day) {
    day.classList.remove("clicked");
  });
  days = 0;
  calculate();
});

document.getElementById("half").addEventListener("click", function() {
  rate = 20;
  document.getElementById("half").classList.add("clicked");
  document.getElementById("full").classList.remove("clicked");
  calculate();
});

document.getElementById("full").addEventListener("click", function() {
  rate = 35;
  document.getElementById("full").classList.add("clicked");
  document.getElementById("half").classList.remove("clicked");
  calculate();
});

function calculate() {
  costDisplay.innerHTML = days * rate;
}