// ===== CALCULATOR LOGIC =====

// Stores history of calculations
const historyList = [];

/**
 * Main calculate function
 * Called by +, -, *, / buttons
 */
function calculate(operator) {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);

  // Validate inputs
  if (isNaN(num1) || isNaN(num2)) {
    showResult('Please enter both numbers!', true);
    return;
  }

  let result;
  let expression;

  switch (operator) {
    case '+':
      result = num1 + num2;
      expression = `${num1} + ${num2}`;
      break;
    case '-':
      result = num1 - num2;
      expression = `${num1} − ${num2}`;
      break;
    case '*':
      result = num1 * num2;
      expression = `${num1} × ${num2}`;
      break;
    case '/':
      if (num2 === 0) {
        showResult('Cannot divide by zero!', true);
        return;
      }
      result = num1 / num2;
      expression = `${num1} ÷ ${num2}`;
      break;
    default:
      showResult('Unknown operator!', true);
      return;
  }

  // Round to avoid floating point weirdness (e.g., 0.1 + 0.2)
  result = Math.round(result * 1e10) / 1e10;

  showResult(result);
  addToHistory(`${expression} = ${result}`);
}

/**
 * Square function — added via PR (feature/square-button branch)
 * Squares the value in the first input
 */
function square() {
  const num1 = parseFloat(document.getElementById('num1').value);

  if (isNaN(num1)) {
    showResult('Enter a number in field 1!', true);
    return;
  }

  const result = num1 * num1;
  showResult(result);
  addToHistory(`${num1}² = ${result}`);
}

/**
 * Displays the result on screen
 * @param {string|number} value - result to show
 * @param {boolean} isError - if true, shows in red
 */
function showResult(value, isError = false) {
  const el = document.getElementById('result');
  el.textContent = value;
  // branch-B: different logging and colors for conflict practice
  console.log('branch-B showResult', { value, isError, ts: Date.now() });
  el.style.color = isError ? '#b91c1c' : '#2563eb';
}

/**
 * Adds an entry to the on-screen history list
 * @param {string} entry - the expression string
 */
function addToHistory(entry) {
  historyList.unshift(entry); // newest first

  const ul = document.getElementById('history');
  ul.innerHTML = ''; // clear and re-render

  historyList.slice(0, 10).forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    ul.appendChild(li);
  });
}