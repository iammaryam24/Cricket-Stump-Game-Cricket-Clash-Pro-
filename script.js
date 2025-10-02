let display = document.getElementById("display");
let historyList = document.getElementById("history");
const API_URL = "http://localhost:5000";

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
}

async function calculate() {
  try {
    let result = eval(display.value);
    if (result === undefined) return;

    // Save to backend
    await fetch(`${API_URL}/calculate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ expression: display.value, result: result.toString() })
    });

    display.value = result;
    loadHistory();
  } catch (err) {
    alert("Invalid Input");
  }
}

async function loadHistory() {
  const res = await fetch(`${API_URL}/history`);
  const data = await res.json();
  historyList.innerHTML = "";
  data.slice().reverse().forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.expression} = ${item.result}`;
    historyList.appendChild(li);
  });
}

// Load history when page starts
loadHistory();

function addToHistory(expression, result) {
  const historyList = document.getElementById("history");
  const li = document.createElement("li");

  const now = new Date();
  const time = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

  li.innerHTML = `
    <strong>${expression} = ${result}</strong>
    <span>${time}</span>
  `;

  historyList.prepend(li); // latest on top
}
