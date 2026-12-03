const tituloBiblioteca = document.querySelector("#titulo-biblioteca");
// console.log(tituloBiblioteca);

// console.log(tituloBiblioteca.textContent);

tituloBiblioteca.textContent = "Nueva Biblioteca";

const enlacesMenu = document.querySelectorAll("nav a");

// console.log(enlacesMenu.length);
// enlacesMenu.forEach((enlace) => {
//   console.log(`Enlace del menú: ${enlace.textContent}`);
// });


const horario = document.querySelector("#horario");

horario.classList.add("aviso");

const ayuda = document.querySelector("#ayuda");
const tituloAyuda = ayuda.querySelector("h2");

tituloAyuda.textContent = "Sección de Ayuda";