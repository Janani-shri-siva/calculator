const currentOperandText = document.getElementById('current');
currentOperand = '';
}


function compute() {
const prev = parseFloat(previousOperand);
const current = parseFloat(currentOperand);
if (isNaN(prev) || isNaN(current)) return;


let result;
switch (operation) {
case '+': result = prev + current; break;
case '−': result = prev - current; break;
case '×': result = prev * current; break;
case '÷': result = current === 0 ? 'Error' : prev / current; break;
default: return;
}


currentOperand = result.toString();
operation = undefined;
previousOperand = '';
}


function clearAll() {
currentOperand = '';
previousOperand = '';
operation = undefined;
}


function deleteNumber() {
currentOperand = currentOperand.slice(0, -1);
}


numberButtons.forEach(btn => {
btn.addEventListener('click', () => {
appendNumber(btn.innerText);
updateDisplay();
});
});


operatorButtons.forEach(btn => {
btn.addEventListener('click', () => {
chooseOperation(btn.dataset.operator);
updateDisplay();
});
});


equalsButton.addEventListener('click', () => {
compute();
updateDisplay();
});


clearButton.addEventListener('click', () => {
clearAll();
updateDisplay();
});


deleteButton.addEventListener('click', () => {
deleteNumber();
updateDisplay();
});