let runningTotal = 0;
let buffer = "0";
let previousOperator = null;
let isCalculationComplete = false; // New state variable

const screen = document.querySelector(".screen");

function buttonclick(value) {
  if (isNaN(value) && value !== ".") {
    // Check for non-numeric and not a decimal point
    handleSymbol(value);
  } else {
    handleNumber(value);
  }
  screen.innerText = buffer;
}

function handleSymbol(symbol) {
  switch (symbol) {
    case "C":
      buffer = "0";
      runningTotal = 0;
      previousOperator = null;
      isCalculationComplete = false;
      break;
    case "=":
      if (previousOperator === null) {
        return;
      }
      flushOperation(parseFloat(buffer));
      previousOperator = null;
      buffer = runningTotal.toString(); // Convert the final result to a string
      runningTotal = 0; // Reset runningTotal for the next full calculation
      isCalculationComplete = true; // Mark that a calculation is complete
      break;
    case "←": // HTML entity for backspace
      if (buffer.length === 1) {
        buffer = "0";
      } else {
        buffer = buffer.substring(0, buffer.length - 1);
      }
      break;
    case "+":
    case "-":
    case "×":
    case "÷":
      handleMath(symbol);
      break;
  }
}

function handleMath(symbol) {
  if (buffer === "0") {
    // If an operator is pressed after a calculation, we want to continue
    if (isCalculationComplete) {
      previousOperator = symbol;
      isCalculationComplete = false;
      return;
    }
    // If no numbers have been entered, just return
    return;
  }

  const floatBuffer = parseFloat(buffer);

  if (runningTotal === 0) {
    runningTotal = floatBuffer;
  } else {
    flushOperation(floatBuffer);
  }

  previousOperator = symbol;
  buffer = "0";
  isCalculationComplete = false; // Reset state for a new operation
}

function flushOperation(floatBuffer) {
  if (previousOperator === "+") {
    runningTotal += floatBuffer;
  } else if (previousOperator === "-") {
    runningTotal -= floatBuffer;
  } else if (previousOperator === "×") {
    runningTotal *= floatBuffer;
  } else if (previousOperator === "÷") {
    if (floatBuffer === 0) {
      buffer = "Error";
      runningTotal = 0;
      previousOperator = null;
      isCalculationComplete = true;
      return;
    }
    runningTotal /= floatBuffer;
  }
}

function handleNumber(numberString) {
  if (isCalculationComplete) {
    buffer = numberString; // Start a new number after a calculation
    isCalculationComplete = false;
  } else if (buffer === "0") {
    buffer = numberString;
  } else {
    buffer += numberString;
  }
}

function init() {
  document
    .querySelector(".calc-buttons")
    .addEventListener("click", function (event) {
      // Use event.target.innerText and trim any whitespace
      const clickedValue = event.target.innerText.trim();
      buttonclick(clickedValue);
    });
}
init();

// let runningTotal = 0;
// let buffer = "0";
// let previousOperator = null;

// const screen = document.querySelector(".screen");

// function buttonclick(value) {
//   console.log(`The value is: '${value}'`);

//   if (isNaN(value)) {
//     // This is not a number
//     handleSymbol(value);
//   } else {
//     //This is a number
//     handleNumber(value);
//   }
//   screen.innerText = buffer;
// }

// function handleSymbol(symbol) {
//   console.log(`the symbol is: ${symbol}`);
//   switch (symbol) {
//     case "C":
//       buffer = "0";
//       runningTotal = 0;
//       break;
//     case "&equals;":
//       if (previousOperator === null) {
//         return;
//       }
//       flushOperation(parseInt(buffer));
//       previousOperator = null;
//       buffer = runningTotal;
//       runningTotal = 0;
//       break;
//     case "&larr;":
//       if (buffer.length === 1) {
//         buffer = "0";
//       } else {
//         buffer = buffer.substring(0, buffer.length - 1);
//       }
//       break;
//     case "&plus;":
//     case "&minus;":
//     case "&times;":
//     case "&divide;":
//       console.log(`inside handlemath is: ${symbol}`);
//       handleMath(symbol);
//       break;
//   }
// }

// function handleMath(symbol) {
//   console.log(`handlemath`, symbol);
//   if (buffer === "0") {
//     // do nothing
//     return;
//   }

//   const intBuffer = parseInt(buffer);

//   if (runningTotal === 0) {
//     runningTotal = intBuffer;
//   } else {
//     flushOperation(intBuffer);
//   }

//   previousOperator = symbol;
//   buffer = "0";
// }

// function flushOperation(intBuffer) {
//   if (previousOperator === "+") {
//     runningTotal += intBuffer;
//   } else if (previousOperator === "-") {
//     runningTotal -= intBuffer;
//   } else if (previousOperator === "×") {
//     runningTotal *= intBuffer;
//   } else if (previousOperator === "÷") {
//     runningTotal /= intBuffer;
//   }
//   console.log(`the runningtotal is: ${runningTotal}`);
// }

// function handleNumber(numberString) {
//   console.log(`The number is: ${buffer}`);
//   if (buffer === "0") {
//     buffer = numberString;
//   } else {
//     buffer += numberString;
//   }
// }

// function init() {
//   document
//     .querySelector(".calc-buttons")
//     .addEventListener("click", function (event) {
//       buttonclick(event.target.innerText);
//     });
// }
// init();
