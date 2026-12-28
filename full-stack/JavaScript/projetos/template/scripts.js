// Eventos em input

{
  const input = document.querySelector("input");

  // keydown - Quando uma tecla é pressionada (captura tudo, incluindo, CTRL, SHIFT, etc.)

  // input.addEventListener("keydown", (event) => {
  //   console.log(event.key)
  // })

  // keypress - Quando uma tecla do tipo caractere é pressionada
  input.addEventListener("keypress", (event) => {
    console.log(event.key);
  });

  input.onchange = (event) => {
    inputChange();
  };

  function inputChange() {
    console.log("O input mudou!");
  }
}
