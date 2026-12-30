// Obtain the DOM elements
const form = document.querySelector("form");
const amount = document.querySelector("#amount");
const currency = document.querySelector("#currency");

// Manipulating the input amount to recieve just numbers
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g;

  amount.value = amount.value.replace(hasCharactersRegex, "");
});

// Catch submit event of the form
form.onsubmit = (event) => {
  event.preventDefault();

  console.log(currency.value);
};
