const CURRENCIES = {
  USD: { name: "US Dollar", rate: 1.0, flag: "🇺🇸", gdp_usd: 28000000000000 },
  EUR: { name: "Euro", rate: 0.92, flag: "🇪🇺", gdp_usd: 18000000000000 },
  GBP: {
    name: "British Pound",
    rate: 0.81,
    flag: "🇬🇧",
    gdp_usd: 3500000000000,
  },
  JPY: {
    name: "Japanese Yen",
    rate: 154.6,
    flag: "🇯🇵",
    gdp_usd: 4500000000000,
  },
  AUD: {
    name: "Australian Dollar",
    rate: 1.5,
    flag: "🇦🇺",
    gdp_usd: 1800000000000,
  },
};

let userScore = 0;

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

function updateFlags() {
  const sourceCode = document.getElementById("source-currency").value;
  const targetCode = document.getElementById("target-currency").value;
  document.getElementById("source-flag").textContent =
    CURRENCIES[sourceCode].flag;
  document.getElementById("target-flag").textContent =
    CURRENCIES[targetCode].flag;
}

function convertCurrency() {
  const amountInput = document.getElementById("amount-input");
  const sourceCode = document.getElementById("source-currency").value;
  const targetCode = document.getElementById("target-currency").value;
  const resultElement = document.getElementById("conversion-result");
  const outputTextElement = document.getElementById("output-text");
  const securityElement = document.querySelector("#boost-percentage");

  const amount = parseFloat(amountInput.value);

  if (amount <= 0 || isNaN(amount)) {
    resultElement.textContent = "INPUT ERROR";
    resultElement.style.color = "#ff0000";
    outputTextElement.textContent =
      "ACCESS DENIED: Enter amount greater than zero.";
    securityElement.textContent = "0.00%";
    return;
  }

  const usdBase = amount / CURRENCIES[sourceCode].rate;
  const targetRate = CURRENCIES[targetCode].rate;
  const finalResult = usdBase * targetRate;
  const formattedResult = finalResult.toFixed(2);

  resultElement.textContent = formattedResult + " " + targetCode;
  resultElement.style.color = "#00ff41";
  outputTextElement.textContent = `INJECTION COMPLETE: ${amount.toFixed(
    2
  )} ${sourceCode} converted to ${formattedResult} ${targetCode}.`;

  calculateGdpBoostAndScore(targetCode, usdBase);
}

function calculateGdpBoostAndScore(targetCode, usdBaseAmount) {
  const targetGdp = CURRENCIES[targetCode].gdp_usd;
  const boostDisplayElement = document.querySelector("#boost-percentage");
  const scoreDisplayElement = document.querySelector("#current-score");

  const gdpBoostFraction = (usdBaseAmount / targetGdp) * 100;
  const pointsGained = gdpBoostFraction * 100000000;

  let formattedBoost;
  if (gdpBoostFraction < 1e-18) {
    formattedBoost = gdpBoostFraction.toExponential(4);
  } else {
    formattedBoost = gdpBoostFraction.toPrecision(10);
  }

  boostDisplayElement.textContent = `${formattedBoost}%`;
  boostDisplayElement.style.color = "#ff00ff";

  const TALLY_RUNS = 5;
  let pointsPerRun = pointsGained / TALLY_RUNS;

  for (let i = 0; i < TALLY_RUNS; i++) {
    userScore += pointsPerRun;
  }

  scoreDisplayElement.textContent = Math.floor(userScore).toLocaleString();
}

document.addEventListener("DOMContentLoaded", () => {
  populateCurrencies();
  const button = document.getElementById("sequence-button");
  if (button) button.addEventListener("click", convertCurrency);
  convertCurrency();
});
