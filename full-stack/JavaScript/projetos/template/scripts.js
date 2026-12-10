// Visualizar o conteúdo do document.
// console.log(document)

// Obter o title da página
// console.log(document.title);

// Acessar o elemento pelo id
// const guest = document.getElementById('guest-2');
// console.log(guest);

// Acessa as propriedades do objeto.
// console.dir(guest);

// Acessar elemento pela class
// const guestByClass = document.getElementsByClassName('guest');
// console.log(guestByClass);

// Exibir o primeiro elemento da lista
// console.log(guestByClass.item(0));
// console.log(guestByClass[1]);

// Selecionar lista elementos pela tag
// const guestsByTag = document.getElementsByTagName('li');
// console.log(guestsByTag);

// Query Selector seleciona os elementos por meio de . #, ou dos próprios elementos do HTML

// Seleção pelo id
const guest = document.querySelector("#guest-1");
console.log(guest);

// Seleção pela class
const guest2 = document.querySelector(".guest");

const guests = document.querySelectorAll(".guest");
console.log(guests)