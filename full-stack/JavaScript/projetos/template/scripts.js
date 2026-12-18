// Adicionando elementos
{
  const guests = document.querySelector("ul");
  
  const newGuest = document.createElement("li");
  const guestName = document.createElement("span");

  guestName.textContent = "Diego";

  newGuest.append(guestName); // Adiciona após o último filho
}