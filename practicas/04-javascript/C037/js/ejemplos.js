// const aviso = document.getElementById('aviso');

// const aviso = document.querySelector("#aviso");
// // aviso.classList.add("nuevo-estilo");
// // aviso.classList.remove("urgente");

// aviso.hidden = true;

// const nombres = ["Juan", "María", "Pedro"]

// console.log(nombres.includes("Ana"));

// const ayuda = document.querySelector("#ayuda");

// console.log(ayuda.textContent);
// // console.log(ayuda.href);
// console.log(ayuda.getAttribute("href"));

// const aviso = document.querySelector("#aviso");

// aviso.setAttribute("title", "La inscripción cierra el viernes");

// const descarga = document.querySelector("#descarga");

// descarga.removeAttribute("disabled");

const parrafos = document.querySelectorAll("p");

// Array.from(parrafos).forEach((parrafo) => {
//   console.log(parrafo.textContent);
// });

const avisosUrgentes = document.querySelectorAll("p");

const avisosUrgentesFiltrados = Array.from(avisosUrgentes).filter((parrafo) => {
  return parrafo.classList.contains("urgente");
});

console.log(avisosUrgentesFiltrados);