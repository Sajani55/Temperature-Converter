// tests.js: automated tests for the functions in converter.js

const list = document.getElementById("results");
const summary = document.getElementById("summary");
let passedCount = 0;
let totalCount = 0;

// check() compares the real answer with the expected answer.
// Decimals can be off by a tiny amount, so we allow a small difference.
function check(name, actual, expected) {
  const passed = Math.abs(actual - expected) < 0.001;
  totalCount++;
  if (passed) {
    passedCount++;
  }

  const li = document.createElement("li");
  li.textContent = (passed ? "PASS: " : "FAIL: ") + name + " (got " + actual + ", expected " + expected + ")";
  li.className = passed ? "pass" : "fail";
  list.appendChild(li);
}

check("100 C is 212 F", convertTemperature(100, "C", "F"), 212);
check("0 C is 273.15 K", convertTemperature(0, "C", "K"), 273.15);
check("32 F is 0 C", convertTemperature(32, "F", "C"), 0);

summary.textContent = passedCount + " of " + totalCount + " tests passed";
