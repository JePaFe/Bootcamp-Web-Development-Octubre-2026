const cursos = [
  { nombre: "HTML", cupos: 4 },
  { nombre: "CSS", cupos: 0 },
  { nombre: "JavaScript", cupos: 2 },
];

// const cursoCSS = cursos[1];

// console.log(cursoCSS);
// console.log(cursoCSS.nombre);

// console.log(cursos[1].nombre);
// console.log(cursos[1].cupos);

// for (let i = 0; i < cursos.length; i++) {
//   // const curso = cursos[i];
//   // console.log(curso.nombre, curso.cupos);

//   const mensaje =
//     "Producto: " + cursos[i].nombre + " Cupos: " + cursos[i].cupos;
//   console.log(mensaje);

//   // Template literal
//   // Backtick syntax for template literals
//   const mensajeTemplate = `Producto: ${cursos[i].nombre} Cupos: ${cursos[i].cupos}`;
//   console.log(mensajeTemplate);
// }

// Funcion declarada
// function saludar() {
//   console.log("¡Hola! Bienvenido a los cursos.");
// }

// Funcion expresada
// const saludar = function () {
//   console.log("¡Hola! Bienvenido a los cursos.");
// };

// Funcion de flecha o arrow function
// const saludar = () => console.log("¡Hola! Bienvenido a los cursos.");

// saludar();

// ---

// function saludar(nombre) {
//   console.log(`¡Hola ${nombre}! Bienvenido a los cursos.`);
// }

// const saludar = function (nombre) {
//   console.log(`¡Hola ${nombre}! Bienvenido a los cursos.`);
// };

// const saludar = nombre => console.log(`¡Hola ${nombre}! Bienvenido a los cursos.`);

// saludar("Juan");

// ---

// function sumar(a, b) {
//   const resultado = a + b;
//   return resultado;
// }

// const sumar = function (a, b) {
//   const resultado = a + b;
//   return resultado;
// };

// const sumar = (a, b) => {
//   const resultado = a + b;
//   return resultado;
// };

// const sumar = (a, b) => {
//   return a + b;
// };

// const sumar = (a, b) => a + b;

// const resultadoSuma = sumar(3, 5);
// console.log(resultadoSuma);

// ---

// const usuario = {
//   nombre: "Juan",
//   edad: 30,
//   email: "juan@example.com",
//   saludar() {
//     console.log(`¡Hola ${this.nombre}! Bienvenido a los cursos.`);
//   },
// };

// usuario.saludar();

// ---

// Desestructuración de objetos

// const curso = { nombre: "CSS", turno: "Noche", cupos: 4 };

// // console.log(
// //   `Curso: ${curso.nombre} - Turno: ${curso.turno} - Cupos: ${curso.cupos}`,
// // );

// const { nombre, cupos } = curso;

// console.log(`Curso: ${nombre} - Cupos: ${cupos}`);

// Operador de propagación o spread operator

const curso = {
  nombre: "CSS",
  turno: "Noche",
  cupos: 4,
};

console.log(curso);

const cursoNuevo = { ...curso, turno: "Tarde", oferta: true }; // Clonamos el objeto curso
// cursoNuevo.turno = "Tarde";

console.log(cursoNuevo);
