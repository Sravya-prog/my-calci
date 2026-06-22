const screen = document.getElementById('screen');
let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetScreen = false;

const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const decimalButton = document.querySelector('.decimal');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');

// Handle Number Inputs
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentInput === '0' || shouldResetScreen) {
            currentInput = button.textContent;
            shouldResetScreen = false;
        } else {
            currentInput += button.textContent;
        }
        updateScreen();
    });
});

// Handle Decimal Points
decimalButton.addEventListener('click', () => {
    if (shouldResetScreen) {
        currentInput = '0.';
        shouldResetScreen = false;
        updateScreen();
        return;
    }
    if (!currentInput.includes('.')) {
        currentInput += '.';
        updateScreen();
    }
});

// Handle Operators
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.getAttribute('data-action');
        
        if (operation !== null && !shouldResetScreen) {
            calculate();
        }
        
        previousInput = currentInput;
        operation = action;
        shouldResetScreen = true;
    });
});

// Handle Equals Action
equalsButton.addEventListener('click', () => {
    if (operation === null || shouldResetScreen) return;
    calculate();
    operation = null;
});

// Main Calculation Logic
function calculate() {
    let result = 0;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case 'add':
            result = prev + current;
            break;
        case 'subtract':
            result = prev - current;
            break;
        case 'multiply':
            result = prev * current;
            break;
        case 'divide':
            if (current === 0) {
                result = 'Error';
            } else {
                result = prev / current;
            }
            break;
        default:
            return;
    }

    // Rounding long floating points safely
    currentInput = typeof result === 'number' ? Math.round(result * 10000000) / 10000000 : result;
    shouldResetScreen = true;
    updateScreen();
}

// Clear Screen
clearButton.addEventListener('click', () => {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetScreen = false;
    updateScreen();
});

// Visual update utility
function updateScreen() {
    // Map internal actions back to display symbols visually if needed
    screen.textContent = currentInput;
}