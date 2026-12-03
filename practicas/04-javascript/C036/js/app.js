const tituloCartelera = document.querySelector("#titulo-cartelera");
const tituloTalleres = document.querySelector("#titulo-talleres");

// console.log(tituloCartelera);
// console.log(tituloTalleres);

const tituloOriginal = tituloCartelera.textContent;
const dia = "jueves";
tituloCartelera.textContent = `Cartelera del ${dia}`;
tituloTalleres.textContent = "Talleres disponibles";
// console.log(`Título anterior: ${tituloOriginal}`);

// Cambiamos el día a viernes
const nuevoDia = "viernes";
tituloCartelera.textContent = `Cartelera del ${nuevoDia}`;

const listaTalleres = document.querySelectorAll("#lista-talleres li");

// backtick ` se usa para template literals en JavaScript
// console.log(`Talleres encontrados: ${listaTalleres.length}`);
// listaTalleres.forEach((taller) => {
//   console.log(taller.textContent);
// });

const tallerDelDia = "HTML";

listaTalleres.forEach((taller) => {
  if (taller.textContent === tallerDelDia) {
    taller.classList.add("destacado");
  }
});

// const mostrarCantidad = (seccion) => {
//   const titulo = seccion.querySelector("h2");
//   const textoTitulo = titulo.textContent;
//   const lista = seccion.querySelectorAll("li");
//   console.log(`${textoTitulo}: ${lista.length}`);
// };

// const seccionTalleresHoy = document.querySelector("#talleres-hoy");
// mostrarCantidad(seccionTalleresHoy);

// const seccionTalleresProximos = document.querySelector("#talleres-proximos");
// mostrarCantidad(seccionTalleresProximos);

//Creamos una función que recibe la sección y devolvemos
//cosas segun los elementos de la seccion que le pasamos

const mostrarCantidadTalleres = (seccion) => {
  const titulo = seccion.querySelector("h2");
  const talleres = seccion.querySelectorAll("li");
  console.log(`Sección: ${titulo.textContent}`);
  console.log(`Cantidad de talleres: ${talleres.length}`);
};

//Elegimos la seccion por su clase y le pasamos la referencia a la función
const talleresDelDia = document.querySelector("#talleres-hoy");
mostrarCantidadTalleres(talleresDelDia);

const talleresProximos = document.querySelector("#talleres-proximos");
mostrarCantidadTalleres(talleresProximos);

const productos = [
  {
    id: 1,
    img: "img/producto1.jpg",
    nombre: "Producto 1",
    precio: 100,
  },
  {
    id: 2,
    img: "img/producto2.jpg",
    nombre: "Producto 2",
    precio: 200,
  },
];

