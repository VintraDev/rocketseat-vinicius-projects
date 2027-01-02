function showDeleteWarning() {
  warning.classList.remove("none");

  clearTimeout(warningTimeout);

  warningTimeout = setTimeout(() => {
    warning.classList.add("none");
  }, 3000);
}

const inputItem = document.querySelector("input[type='text']");
const addItem = document.querySelector("button");
const ul = document.querySelector("ul");
const warning = document.querySelector("div#warning");
const exitWarning = document.querySelector("#exit-warning");
let warningTimeout;

exitWarning.addEventListener("click", () => {
  clearTimeout(warningTimeout);
  warning.classList.add("none");
});

addItem.addEventListener("click", () => {
  if (inputItem.value === "") {
    alert("Não é possível cadastrar item vazio!");
    return;
  }

  ul.innerHTML += `<li>
            <input type="checkbox" name="check" id="check">
            ${inputItem.value}
            <button type="button"><img src="images/icons/trash.svg" alt="trash icon"></button>
          </li>`;

  inputItem.value = "";
});

ul.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (button) {
    const item = button.closest("li");

    item.remove();

    showDeleteWarning();
  }
});
