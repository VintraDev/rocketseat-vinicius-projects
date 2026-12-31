// Cotation of currencies today
const USD = 5.7;
const EUR = 6.02;
const GBP = 7.25;

// Obtain the DOM elements
const form = document.querySelector("form");
const amount = document.querySelector("#amount");
const currency = document.querySelector("#currency");
const footer = document.querySelector("main footer");
const description = document.querySelector("#description");
const result = document.querySelector("#result");

// Manipulating the input amount to recieve just numbers
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g;

  amount.value = amount.value.replace(hasCharactersRegex, "");
});

// Catch submit event of the form
form.onsubmit = (event) => {
  event.preventDefault();

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$");
      break;
    case "EUR":
      convertCurrency(amount.value, EUR, "€");
      break;
    case "GBP":
      convertCurrency(amount.value, GBP, "£");
  }
};

// Function to convert
function convertCurrency(amount, price, symbol) {
  try {
    // Show the value of the current selected currency.
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;
    let total = amount * price;
    total = formatCurrencyBRL(total).replace("R$", "");

    // Shows total result
    result.textContent = `${total} Reais`;

    // Apply the class thats show footer
    footer.classList.add("show-result");
  } catch (error) {
    console.log(error);

    // Remove the class thats hide footer
    footer.classList.remove("show-result");
    alert("Não foi possível converter. Tente novamente mais tarde.");
  }
}

// format currency to Real
function formatCurrencyBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
