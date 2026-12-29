// Visualizar o conteúdo do document.
{
  console.log("-=-=-=-=-=-=-=-=-=-=-=-=-=-=-");
  console.log("Acessar elementos");
  console.log("-=-=-=-=-=-=-=-=-=-=-=-=-=-=-");

  console.log(document);

  // Obter o title da página
  console.log(document.title);

  // Acessar o elemento pelo id
  const guest = document.getElementById("guest-2");
  console.log(guest);

  // Acessa as propriedades do objeto.
  console.dir(guest);

  // Acessar elemento pela class
  const guestByClass = document.getElementsByClassName("guest");
  console.log(guestByClass);

  // Exibir o primeiro elemento da lista
  console.log(guestByClass.item(0));
  console.log(guestByClass[1]);

  // Selecionar lista elementos pela tag
  const guestsByTag = document.getElementsByTagName("li");
  console.log(guestsByTag);
}

// Query Selector seleciona os elementos por meio de . #, ou dos próprios elementos do HTML

{
  console.log("-=-=-=-=-=-=-=-=-=-=-=-=-=-=-");
  console.log("Query Selector");
  console.log("-=-=-=-=-=-=-=-=-=-=-=-=-=-=-");

  // Seleção pelo id
  const guest = document.querySelector("#guest-1");
  console.log(guest);

  // Seleção pela class
  const guest2 = document.querySelector(".guest");

  const guests = document.querySelectorAll(".guest");
}

{
  console.log("-=-=-=-=-=-=-=-=-=-=-=-=-=-=-");
  console.log("Manipulando o HTML");
  console.log("-=-=-=-=-=-=-=-=-=-=-=-=-=-=-");

  // Seleção pelo id
  const guest = document.querySelector("#guest-1 span");

  // Retorna o conteúdo como texto.
  // console.log(guest.textContent);

  // Insere o texto Maria dentro do span de #guest-1
  // guest.textContent = "Maria"; // Retorna o conteúdo visível e oculto
  console.log(guest.innerText); // Retorna somente o conteúdo visível
  console.log(guest.innerHTML); // Retorna o HTML como texto do elemento1
}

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

// Adicionando elementos
{
  const guests = document.querySelector("ul");

  const newGuest = document.createElement("li");
  newGuest.classList.add("guest");
  const guestName = document.createElement("span");

  guestName.textContent = "Diego";

  newGuest.append(guestName); // Adiciona após o último filho
  newGuest.prepend(guestName); // Adiciona antes

  guests.append(newGuest);
}

// Manipulando atributos
{
  const input = document.querySelector("input");

  // ADICIONAR OU ATUALIZAR UM ATRIBUTO
  // input.setAttribute("type", "file");

  // REMOVER ATRIBUTOS
  // input.removeAttribute("id");
}

// Events
{
  window.addEventListener("load", () => {
    console.log("A página foi carregada!");
  });

  addEventListener("click", (event) => {
    event.preventDefault();

    // Retorna todas as informações do evento
    console.log(event);

    // Retorna o elemento clicado
    console.log(event.target);

    // Retorna o textContent do elemento clicado
    console.log(event.target.textContent);
  });
}

// Eventos de um elemento específico

{
  const ul = document.querySelector("ul");

  ul.addEventListener("scroll", () => {
    if (ul.scrollTop > 300) {
      // console.log("FIM DA LISTA");

      ul.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  });

  const button = document.querySelector("button");

  button.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("CLICOU!");
  });
}

// Eventos de formulário

{
  const form = document.querySelector("form");

  form.onsubmit = (event) => {
    event.preventDefault();

    console.log("Você fez submit no formulário! #1");
  };

  form.onsubmit = (event) => {
    event.preventDefault();

    console.log("Você fez submit no formulário! #2");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log("Você fez submit no formulário! #3");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log("Você fez submit no formulário! #4");
  });
}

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
