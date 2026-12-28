// Expressões regex

{
  const input = document.querySelector("input");
  const regex = /\D+/g; // Identifica caractéres, em sequência, globalmente

  // input.addEventListener("input", () => {
  // const value = input.value;

  // Retorna o padrão encontrado na string.
  // console.log(value.match(regex));

  // Testa se mantem o padrão
  // const isValid = regex.test(value);
  // console.log(isValid);
  // });

  const form = document.querySelector("form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value;

    if (regex.test(value)) {
      console.log(value);
    } else {
      alert("Padrão não encontrado");
    }
  });
}
