// Input
{
  const input = document.querySelector("#name");

  // Adicione a classe.
  input.classList.add("input-error");

  // Remove a classe
  input.classList.remove("input-error");

  // Ativa e desativa a classe
  input.classList.toggle("input-error");

  const button = document.querySelector("button");

  // Muda a cor utilizando propriedades css do elemento
  button.style.backgroundColor = "red";
}
