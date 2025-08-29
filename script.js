// script.js
function append(char) {
  const result = document.getElementById('result');
  result.value += char;
}

function clearDisplay() {
  document.getElementById('result').value = '';
}

function deleteLast() {
  const result = document.getElementById('result');
  result.value = result.value.slice(0, -1);
}

function calculate() {
  const result = document.getElementById('result');
  try {
    result.value = eval(result.value.replace('%', '/100'));
  } catch (e) {
    result.value = 'Error';
  }
}

// Optional: Keyboard support
document.addEventListener('keydown', function(event) {
  const key = event.key;
  if (/[0-9+\-*/.%]/.test(key)) {
    append(key);
  } else if (key === 'Enter') {
    calculate();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key === 'Escape') {
    clearDisplay();
  }
});
