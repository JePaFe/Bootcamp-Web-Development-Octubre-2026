// E01

const tallerDelDia = "CSS";

const talleres = document.querySelectorAll("#talleres li");

talleres.forEach((taller) => {
  if (taller.textContent == tallerDelDia) {
    taller.classList.add("destacado");
  } else {
    taller.classList.remove("destacado");
  }
});

// E02

const talleresCancelados = ["HTML", "Git"];

talleres.forEach((taller) => {
  taller.hidden = talleresCancelados.includes(taller.textContent);
});

// E03

let contadorVirtuales = 0;

talleres.forEach((taller) => {
  if (taller.getAttribute("data-modalidad") == "virtual" && !taller.hidden) {
    contadorVirtuales++;
  }
});

console.log(`Talleres virtuales disponibles: ${contadorVirtuales}`);

// E04

const enlaceInscripcion = document.querySelector("#enlace-inscripcion");

if (contadorVirtuales > 0) {
  enlaceInscripcion.setAttribute("href", "#inscripcion-virtual");
  enlaceInscripcion.textContent = "Inscripción virtual";
} else {
  enlaceInscripcion.setAttribute("href", "#inscripcion-presencial");
  enlaceInscripcion.textContent = "Inscripción presencial";
}

// E05

let contadorVisibles = 0;

talleres.forEach((taller) => {
  if (!taller.hidden) {
    contadorVisibles++;
  }
});

const botonReserva = document.querySelector("#boton-reserva");

if (contadorVisibles > 0) {
  botonReserva.removeAttribute("disabled");
} else {
  botonReserva.setAttribute("disabled", "");
}

// E06

const resumenTalleres = document.querySelector("#resumen-talleres");

if (contadorVisibles === 0) {
  resumenTalleres.textContent = "Hoy no hay talleres disponibles.";
  enlaceInscripcion.hidden = true;
} else {
  resumenTalleres.textContent = `Disponibles: ${contadorVisibles} · Virtuales: ${contadorVirtuales}`;
  enlaceInscripcion.hidden = false;
}