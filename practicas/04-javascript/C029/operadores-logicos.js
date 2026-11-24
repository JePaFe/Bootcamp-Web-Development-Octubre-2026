// // = Asignación de variables

// const nombre = "Juan";
// console.log(nombre);

// let numero;
// numero = 5;
// console.log(numero);

// numero = 10;
// console.log(numero);

// // +=, -=, *=, /=

// numero += 5;
// console.log(numero); // 15

// numero -= 3;
// console.log(numero); // 12

// numero *= 2;
// console.log(numero); // 24

// numero /= 4;
// console.log(numero); // 6

// // Desigualdad

// console.log(numero != 6); // false
// console.log(numero !== 6); // false

// console.log(numero != 5); // true
// console.log(numero !== 5); // true

// ---

// const saldo = 50000;
// const retiro = 60000;

// if (saldo >= retiro) {
//   console.log(`Saldo restante: ${saldo - retiro}`);
// } else {
//   console.log("Saldo insuficiente");
// }

// ---

// const temperatura = 25;

// if (temperatura >= 30) {
//   console.log("Hace calor");
// } else if (temperatura >= 15) {
//   console.log("Temperatura templada");
// } else {
//   console.log("Hace frío");
// }

// const importe = 10000;
// let costoEnvio;

// if (importe >= 50000) {
//   costoEnvio = 0;
// } else if (importe >= 25000) {
//   costoEnvio = 2500;
// } else {
//   costoEnvio = 5000;
// }

// const total = importe + costoEnvio;
// console.log(`Compra: ${importe}`);
// console.log(`Envío: ${costoEnvio}`);
// console.log(`Total: ${total}`);

// ---

// Operador lógico && (AND)

// const edad = 20;
// const tieneEntrada = true;

// // if (edad >= 18) {
// //   if (tieneEntrada == true) {
// //     console.log("Puede ingresar");
// //   }
// // }

// if (edad >= 18 && tieneEntrada == true) {
//   console.log("Puede ingresar");
// } else {
//   console.log("No puede ingresar");
// }

// let longitud = 100;

// const minimo = 95;
// const maximo = 105;

// if (longitud >= minimo && longitud <= maximo) {
//   console.log("Pieza aceptada");
// } else {
//   console.log("Pieza rechazada");
// }

// Operador lógico || (OR)

// const dia = "domingo";

// if (dia === "sábado" || dia === "domingo") {
//   console.log("Es fin de semana");
// } else {
//   console.log("Es día laborable");
// }

// const edad = 50;

// const minimo = 12;
// const maximo = 65;

// if (edad < minimo || edad >= maximo) {
//   console.log("Tiene descuento");
// } else {
//   console.log("Paga tarifa normal");
// }

// Operador lógico ! (NOT)

// const tieneEntrada = false;

// // if (!tieneEntrada) {
// //   console.log("No puede ingresar");
// // } else {
// //   console.log("Puede ingresar");
// // }

// if (tieneEntrada) {
//   console.log("Puede ingresar");
// } else {
//   console.log("No puede ingresar");
// }

// const habitacionOcupada = false;

// if (!habitacionOcupada) {
//   console.log("Habitación disponible");
// } else {
//   console.log("Habitación no disponible");
// }

// const tieneEmail = true;
// const tieneTelefono = true;
// const notificacionesDesactivadas = false;

// if ((tieneEmail || tieneTelefono) && !notificacionesDesactivadas) {
//   console.log("Notificación enviada");
// } else {
//   console.log("Notificación no enviada");
// }