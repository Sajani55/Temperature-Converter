
const valueInput = document.getElementById("value");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const resultSmall = document.getElementById("result-small");
const result = document.getElementById("result");

const symbols = { C: "°C", F: "°F", K: "K" };

function update() {
  const value = parseFloat(valueInput.value);
  result.classList.remove("error");

  if (isNaN(value)) {
    resultSmall.textContent = "";
    result.textContent = "Enter a number";
    result.classList.add("error");
    return;
  }

  const answer = convertTemperature(value, fromSelect.value, toSelect.value);
  const rounded = Math.round(answer * 100) / 100;

  resultSmall.textContent = value + " " + symbols[fromSelect.value] + " equals";
  result.textContent = rounded + " " + symbols[toSelect.value];
}

valueInput.addEventListener("input", update);
fromSelect.addEventListener("change", update);
toSelect.addEventListener("change", update);

update();
