const amount = document.querySelector("#amount");

// Manipulating the input amount to recieve just numbers
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g;

  amount.value = amount.value.replace(hasCharactersRegex, "");
});
