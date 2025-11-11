// ==========================================================
// JAVASCRIPT IMPLEMENTATION FOR THE CURRENCY MATRIX
// ==========================================================

// 1. Declare variables using let or const
const CURRENCIES = {
  USD: { name: "US Dollar", rate: 1.0, flag: "🇺🇸" },
  EUR: { name: "Euro", rate: 0.92, flag: "🇪🇺" },
  GBP: { name: "British Pound", rate: 0.81, flag: "🇬🇧" },
  JPY: { name: "Japanese Yen", rate: 154.6, flag: "🇯🇵" },
  AUD: { name: "Australian Dollar", rate: 1.5, flag: "🇦🇺" },
};

let securityCheckValue = 0;

// Populate currency dropdowns
function populateCurrencies() {
  const sourceSelect = document.getElementById("source-currency");
  const targetSelect = document.getElementById("target-currency");

  for (const code in CURRENCIES) {
    if (CURRENCIES.hasOwnProperty(code)) {
      const currency = CURRENCIES[code];
      const option = new Option(`${code} - ${currency.name}`, code);
      const optionClone = option.cloneNode(true);

      sourceSelect.add(option);
      targetSelect.add(optionClone);
    }
  }

  sourceSelect.value = "USD";
  targetSelect.value = "EUR";

  sourceSelect.addEventListener("change", updateFlags);
  targetSelect.addEventListener("change", updateFlags);

  updateFlags();
}

// Update the flag emojis
function updateFlags() {
  const sourceCode = document.getElementById("source-currency").value;
  const targetCode = document.getElementById("target-currency").value;

  document.getElementById("source-flag").textContent =
    CURRENCIES[sourceCode].flag;
  document.getElementById("target-flag").textContent =
    CURRENCIES[targetCode].flag;
}

// Core conversion logic
function convertCurrency() {
  const amountInput = document.getElementById("amount-input");
  const sourceCode = document.getElementById("source-currency").value;
  const targetCode = document.getElementById("target-currency").value;
  const resultElement = document.getElementById("conversion-result");
  const outputTextElement = document.getElementById("output-text");
  const securityElement = document.querySelector("#security-check-status");

  const amount = parseFloat(amountInput.value);

  if (amount <= 0 || isNaN(amount)) {
    resultElement.textContent = "INPUT ERROR";
    resultElement.style.color = "#ff0000";
    outputTextElement.textContent =
      "ACCESS DENIED: Enter amount greater than zero.";
    securityElement.textContent = "VALIDATION FAILED";
    securityElement.style.color = "#ff0000";
    return;
  }

  const usdBase = amount / CURRENCIES[sourceCode].rate;
  const targetRate = CURRENCIES[targetCode].rate;
  const finalResult = usdBase * targetRate;
  const formattedResult = finalResult.toFixed(2);

  resultElement.textContent = formattedResult + " " + targetCode;
  resultElement.style.color = "#00ff41";

  outputTextElement.textContent = `CONVERSION EXECUTED: ${amount.toFixed(
    2
  )} ${sourceCode} = ${formattedResult} ${targetCode}`;

  runOperatorCheck(securityElement, finalResult);
}

// Loop and operator demonstration
function runOperatorCheck(displayElement, result) {
  securityCheckValue = 0;
  const RATE_COUNT = 4;

  for (let i = 0; i < RATE_COUNT; i++) {
    securityCheckValue += result;
  }

  const varianceCheck = securityCheckValue / RATE_COUNT;
  let statusMessage = `Average Variance Check: `;

  if (varianceCheck.toFixed(2) === result.toFixed(2)) {
    statusMessage += "Stability Confirmed.";
    displayElement.style.color = "#ff00ff";
  } else {
    statusMessage += "HIGH VARIANCE WARNING!";
    displayElement.style.color = "#ff0000";
  }

  displayElement.textContent = statusMessage;
}

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  populateCurrencies();

  const button = document.getElementById("sequence-button");
  if (button) {
    button.addEventListener("click", convertCurrency);
  }
  convertCurrency();
});
