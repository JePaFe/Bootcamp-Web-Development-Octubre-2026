// const edad = 17;

// // let entrada;

// // if (edad >= 18) {
// //   entrada = "General";
// // } else {
// //   entrada = "Menor";
// // }

// // const resultado = condicion ? valorSiEsVerdadera : valorSiEsFalsa;

// const entrada = edad >= 18 ? "General" : "Menor";

// console.log(entrada); // Menor

// --- Callbacks

// function saludar(nombre, callback) {
//   const texto = `Hola, ${nombre}`;
//   callback(texto);
// }

// saludar("Juan", function (mensaje) {
//   console.log(mensaje);
// });

// ---

// function calculadora(a, b, operacion = "+") {
//   if (operacion === "+") {
//     return a + b;
//   } else if (operacion === "-") {
//     return a - b;
//   } else if (operacion === "*") {
//     return a * b;
//   } else if (operacion === "/") {
//     return a / b;
//   } else {
//     return null;
//   }
// }

// console.log(calculadora(4, 2)); // 6
// console.log(calculadora(4, 2, "-")); // 2
// console.log(calculadora(4, 2, "*")); // 8
// console.log(calculadora(4, 2, "/")); // 2
// console.log(calculadora(4, 2, "%")); // null

// ---

// function sumar(a, b) {
//   return a + b;
// }

// function restar(a, b) {
//   return a - b;
// }

// function calculadora(a, b, operacion) {
//   return operacion(a, b);
// }

// console.log(calculadora(4, 2, sumar)); // 6
// console.log(calculadora(6, 3, restar)); // 3

// console.log(calculadora(5, 2, function (a, b) {
//   return a * b;
// })); // 10

// ---

// function mostrarConsole(mensaje) {
//     console.log(mensaje);
// }

// function mostrarAlert(mensaje) {
//     alert(mensaje);
// }

// function mostrarMensaje(mensaje, mostrar) {
//   mensaje = mensaje.toUpperCase();
//   mostrar(mensaje);
// }

// mostrarMensaje("Hola, mundo!", mostrarConsole);
// mostrarMensaje("Hola, mundo!", mostrarAlert);

// ---

// function saludar(nombre) {
//   return `Hola, ${nombre}`;
// }

// const saludar = function (nombre) {
//   return `Hola, ${nombre}`;
// };

// const mensaje = saludar("Juan");

// console.log(mensaje);

// ---

const cursos = [
  { nombre: "HTML", turno: "Mañana", precio: 1000 },
  { nombre: "CSS", turno: "Noche", precio: 1200 },
  { nombre: "JavaScript", turno: "Noche", precio: 1500 },
];

// function buscarTurnoNoche(curso) {

//   if (curso.turno == "Noche") {
//     return true;
//   } else {
//     return false;
//   }
// }

// function buscarTurnoNoche(curso) {
//   if (curso.turno == "Noche") {
//     return true;
//   }

//   return false;
// }

// const buscarTurnoNoche = function (curso) {
//   if (curso.turno == "Noche") {
//     return true;
//   }

//   return false;
// };

// const buscarTurnoNoche = (curso) => {
//   if (curso.turno == "Noche") {
//     return true;
//   }

//   return false;
// };

// const buscarTurnoNoche = (curso) => {
//   return curso.turno == "Noche" ? true : false;
// };

// const buscarTurnoNoche = (curso) => curso.turno == "Noche" ? true : false;

// const buscarTurnoNoche = (curso) => curso.turno == "Noche";
// const cursoNoche = cursos.find(buscarTurnoNoche);

// const cursoNoche = cursos.find(curso => curso.turno == "Noche");

// console.log(cursoNoche);

// Falsy values in JavaScript include:
// false
// 0
// ""
// null
// undefined
// NaN

// Truely values in JavaScript include anything that is not falsy, such as:
// true
// 1
// "non-empty string"
// []
// {}
// function() {}

// const cursosNoche = cursos.filter((curso) => curso.turno == "Noche");
// console.log(cursosNoche);

// const nombresCursos = cursos.map((curso) => curso.nombre);
// console.log(nombresCursos);

// const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const numerosPorTres = numeros.map((numero) => numero * 7);
// console.log(numerosPorTres);

// const nuevoPrecios = cursos.map((curso) => {
//   return {
//     ...curso, // Spread operator to copy existing properties
//     precio: curso.precio * 1.1, // Aumenta el precio en un 10%
//   };
// });

// console.log(nuevoPrecios);

// for (let i = 0; i < cursos.length; i++) {
//   const curso = cursos[i];
//   console.log(`${curso.nombre}`);
// }

// cursos.forEach((curso) => console.log(curso.nombre));

const usuario = {
  nombre: "Juan",
  edad: 30,
  email: "juan@example.com",
};

const { nombre, apellido } = usuario; // Desestructuración de propiedades del objeto usuario

console.log(usuario.nombre, nombre, apellido);