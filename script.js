// 🌍 Global Variables
let display = "0";
let operand1 = null;
let operand2 = null;
let operator = null;
let history = [];

// แสดงผลบนจอ
function updateDisplay() {
  document.getElementById("display").innerText = display;
}


// 1️⃣ Append Digit
function appendDigit(digit) {
  // กัน 0 ซ้ำด้านหน้า
  if (display === "0" && digit === 0) return;

  if (display === "0") {
    display = String(digit);
  } else {
    display += digit;
  }

  updateDisplay();
}


// 2️⃣ Select Operator
function selectOperator(op) {
  // ถ้ามี operator ค้างอยู่ → คำนวณก่อน
  if (operator !== null && display !== "") {
    calculate();
  }

  operand1 = Number(display);
  operator = op;
  display = ""; // รอเลขตัวใหม่
}


// 3️⃣ Append Decimal
function appendDecimal() {
  if (display.includes(".")) return;

  if (display === "" || display === "0") {
    display = "0.";
  } else {
    display += ".";
  }

  updateDisplay();
}


// 4️⃣ Calculate
function calculate() {
  if (operator === null || display === "") return;

  operand2 = Number(display);

  // 🚫 หารศูนย์
  if (operator === "÷" && operand2 === 0) {
    alert("Cannot divide by zero!");
    display = "0";
    updateDisplay();
    return;
  }

  let result;

  if (operator === "+") result = operand1 + operand2;
  else if (operator === "-") result = operand1 - operand2;
  else if (operator === "×") result = operand1 * operand2;
  else if (operator === "÷") result = operand1 / operand2;

  // บันทึก history
  let historyEntry = `${operand1} ${operator} ${operand2} = ${result}`;
  history.unshift(historyEntry); // ล่าสุดขึ้นก่อน

  display = String(result);
  operand1 = result;
  operator = null;

  updateDisplay();
  updateHistoryDisplay();
}


// 5️⃣ Clear All
function clearAll() {
  display = "0";
  operand1 = null;
  operand2 = null;
  operator = null;
  updateDisplay();
}


// 6️⃣ Update History Display
function updateHistoryDisplay() {
  const historyDiv = document.getElementById("history-list");
  historyDiv.innerHTML = "";

  // แสดงสูงสุด 10 รายการ
  history.slice(0, 10).forEach(item => {
    const div = document.createElement("div");
    div.textContent = "• " + item;
    historyDiv.appendChild(div);
  });
}


// 🔌 Event Listeners

// Numbers
for (let i = 0; i <= 9; i++) {
  document
    .getElementById(`btn-${i}`)
    .addEventListener("click", () => appendDigit(i));
}

// Operators
document.getElementById("btn-add").addEventListener("click", () => selectOperator("+"));
document.getElementById("btn-subtract").addEventListener("click", () => selectOperator("-"));
document.getElementById("btn-multiply").addEventListener("click", () => selectOperator("×"));
document.getElementById("btn-divide").addEventListener("click", () => selectOperator("÷"));

// Decimal
document.getElementById("btn-decimal").addEventListener("click", appendDecimal);

// Equals
document.getElementById("btn-equals").addEventListener("click", calculate);

// Clear
document.getElementById("btn-clear").addEventListener("click", clearAll);
