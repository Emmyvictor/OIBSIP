// ==========================================
// JAVASCRIPT CALCULATOR
// ==========================================

// ==========================================
// 1. SELECT THE DISPLAY
// ==========================================

// document.getElementById() allows us to
// find an HTML element using its ID.

const display = document.getElementById("display");

// ==========================================
// 2. SELECT ALL BUTTONS
// ==========================================

// querySelectorAll() selects all HTML elements
// that match the CSS selector.

// Here we are selecting every button
// inside the calculator.

const buttons = document.querySelectorAll(".buttons button");

// ==========================================
// 3. CREATE VARIABLES
// ==========================================

// These variables will help us keep track
// of the calculator's current state.

let currentInput = "";

let firstNumber = "";

let operator = "";

let shouldResetDisplay = false;

// ==========================================
// 4. LOOP THROUGH ALL BUTTONS
// ==========================================

// forEach() allows us to perform an action
// on every button.

buttons.forEach(function (button) {
  // ======================================
  // 5. LISTEN FOR A CLICK
  // ======================================

  // addEventListener() waits for an event.
  //
  // In this case, we are waiting for
  // the user to click a calculator button.

  button.addEventListener("click", function () {
    // ==================================
    // 6. GET THE BUTTON VALUE
    // ==================================

    // dataset.value reads the
    // data-value attribute from HTML.

    const value = button.dataset.value;

    // ==================================
    // 7. GET THE BUTTON ACTION
    // ==================================

    // Some buttons do not have a value.
    //
    // For example:
    // AC
    // DEL
    // =
    //
    // Instead, they have a data-action.

    const action = button.dataset.action;

    // ==================================
    // 8. HANDLE CLEAR BUTTON
    // ==================================

    if (action === "clear") {
      // Reset everything.

      currentInput = "";

      firstNumber = "";

      operator = "";

      shouldResetDisplay = false;

      // Put zero back on the screen.

      display.value = "0";

      return;
    }

    // ==================================
    // 9. HANDLE DELETE BUTTON
    // ==================================

    if (action === "delete") {
      // slice() removes the last character.

      currentInput = currentInput.slice(0, -1);

      // Show the updated number.

      display.value = currentInput || "0";

      return;
    }

    // ==================================
    // 10. HANDLE EQUAL BUTTON
    // ==================================

    if (action === "calculate") {
      calculate();

      return;
    }

    // ==================================
    // 11. HANDLE OPERATORS
    // ==================================

    if (
      value === "+" ||
      value === "-" ||
      value === "*" ||
      value === "/" ||
      value === "%"
    ) {
      // If the user has not entered
      // a number, do nothing.

      if (currentInput === "") {
        return;
      }

      // Store the first number.

      firstNumber = parseFloat(currentInput);

      // Store the operator.

      operator = value;

      // Tell the calculator that
      // the next number should start fresh.

      shouldResetDisplay = true;

      return;
    }

    // ==================================
    // 12. HANDLE NUMBERS
    // ==================================

    if (value >= "0" && value <= "9") {
      // If the calculator is waiting
      // for a new number, clear the
      // previous input first.

      if (shouldResetDisplay) {
        currentInput = "";

        shouldResetDisplay = false;
      }

      // Add the clicked number
      // to the current input.

      currentInput += value;

      // Display the number.

      display.value = currentInput;

      return;
    }

    // ==================================
    // 13. HANDLE DECIMAL POINT
    // ==================================

    if (value === ".") {
      // Prevent the user from entering
      // multiple decimal points.

      if (!currentInput.includes(".")) {
        // If there is no number yet,
        // start with 0.

        if (currentInput === "") {
          currentInput = "0";
        }

        // Add the decimal point.

        currentInput += ".";

        // Update the display.

        display.value = currentInput;
      }
    }
  });
});

// ==========================================
// 14. CALCULATION FUNCTION
// ==========================================

// A function allows us to create reusable
// blocks of code.
//
// Instead of writing the calculation logic
// inside the button event, we put it here.

function calculate() {
  // ======================================
  // CHECK IF WE HAVE ENOUGH INFORMATION
  // ======================================

  if (firstNumber === "" || operator === "" || currentInput === "") {
    return;
  }

  // Convert the current input
  // from a string to a number.

  const secondNumber = parseFloat(currentInput);

  // This variable will store
  // our final answer.

  let result;

  // ======================================
  // PERFORM THE CALCULATION
  // ======================================

  switch (operator) {
    // Addition

    case "+":
      result = firstNumber + secondNumber;

      break;

    // Subtraction

    case "-":
      result = firstNumber - secondNumber;

      break;

    // Multiplication

    case "*":
      result = firstNumber * secondNumber;

      break;

    // Division

    case "/":
      // Prevent division by zero.

      if (secondNumber === 0) {
        display.value = "Cannot divide by 0";

        resetCalculator();

        return;
      }

      result = firstNumber / secondNumber;

      break;

    // Percentage

    case "%":
      result = firstNumber % secondNumber;

      break;
  }

  // ======================================
  // SHOW RESULT
  // ======================================

  display.value = result;

  // Store the result as the
  // current input.

  currentInput = result.toString();

  // Clear the previous operator.

  firstNumber = "";

  operator = "";

  shouldResetDisplay = true;
}

// ==========================================
// 15. RESET CALCULATOR FUNCTION
// ==========================================

// This function helps us reset the
// calculator after an error.

function resetCalculator() {
  currentInput = "";

  firstNumber = "";

  operator = "";

  shouldResetDisplay = false;
}
