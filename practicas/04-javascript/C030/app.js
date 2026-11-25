// E01

// let saldo = 25000;

// console.log("Saldo inicial: ", saldo);

// // saldo = saldo + 15000;
// saldo += 15000;

// console.log("Después del depósito: ", saldo);

// // saldo = saldo - 8500;
// saldo -= 8500;

// console.log("Después de la compra: ", saldo);

// // saldo = saldo + 5000;
// saldo += 5000;

// console.log("Después del segundo depósito: ", saldo);

// // saldo = saldo - 12000;
// saldo -= 12000;

// console.log("Después del pago: ", saldo);

// console.log("Saldo final: ", saldo);

// ---

// E02

// const a = 10;
// const b = "10";
// const c = 20;
// const d = "20";

// console.log(a == b); // true
// console.log(a === b); // false
// console.log(a != b); // false
// console.log(a !== b); // true

// console.log(a == c); // false
// console.log(a !== c); // true

// console.log(b === d); // false
// console.log(c == d); // true
// console.log(c !== d); // true

// console.log(a >= 10); // true
// console.log(c < a); // fase
// console.log(a <= c); // true

// E03

// let mesesDesdeCompra = 13;
// const costoRevision = 15000;
// let importeAPagar;

// if (mesesDesdeCompra <= 12) {
//   console.log("Garantía vigente");
//   importeAPagar = 0;
// } else {
//   console.log("Garantía vencida");
//   importeAPagar = costoRevision;
// }

// console.log("Importe a pagar: ", importeAPagar);

// ---

// if (tienePermiso == false)
// if (!tienePermiso)

// ---

// E04

// let consumo = 500;
// let precioPorKwh;

// if (consumo <= 100) {
//   precioPorKwh = 80;
// } else if (consumo <= 300) {
//   precioPorKwh = 120;
// } else {
//   precioPorKwh = 150;
// }

// const importeTotal = consumo * precioPorKwh;

// console.log("Consumo:", consumo, "kWh");
// console.log("Precio por kWh:", precioPorKwh);
// console.log("Importe total:", importeTotal);

// E05

// let edad = 20;
// let promedio = 8;
// let asistencia = 90;

// // true && true && true
// // true && true && true = true

// if (edad >= 18 && promedio >= 7 && asistencia >= 80) {
//   console.log("Beca aprobada");
// } else {
//   console.log("Beca rechazada");
// }

// E06

// let telefonoDisponible = true;
// let chatDisponible = true;
// let enMantenimiento = true;

// // telefonoDisponible
// // false == true = false
// // true == true = true

// // enMantenimiento
// // false == false = true
// // !false = true
// // !true = false

// // Si esta disponible el telefono o el chat y no esta en mantenimiento, la atención está disponible.
// if ((telefonoDisponible || chatDisponible) && !enMantenimiento) {
//   console.log("Atención disponible");
// } else {
//   console.log("Atención no disponible");
// }

// // if (
// //   (telefonoDisponible == true || chatDisponible == true) &&
// //   enMantenimiento == false
// // ) {
// //   console.log("Atención disponible");
// // } else {
// //   console.log("Atención no disponible");
// // }

// // if (
// //   telefonoDisponible == true &&
// //   chatDisponible == true &&
// //   enMantenimiento == false
// // ) {
// //   console.log("Atención disponible");
// // } else {
// //   console.log("Atención no disponible");
// // }

// E07

// let edad = 20;
// let tieneConocimientosPrevios = false;
// let realizoCursoIntroductorio = true;
// let plazasDisponibles = 5;

// if (edad < 18) {
//   console.log("Inscripción rechazada: edad insuficiente");
// } else if (!tieneConocimientosPrevios && !realizoCursoIntroductorio) {
//   console.log(
//     "Inscripción rechazada: requisitos de conocimientos no cumplidos",
//   );
// } else if (plazasDisponibles <= 0) {
//   console.log("Inscripción rechazada: no hay plazas disponibles");
// } else {
//   console.log("Inscripción aprobada");
// }

let edad = 16;
let conocPrevios = false;
let cursoIntro = true;
let plazasDisp = 5;

if (edad >= 18 && (conocPrevios || cursoIntro) && plazasDisp > 0) {
  console.log("Correcto. Puedes inscribirte");
} else if (edad >= 18 && (conocPrevios || cursoIntro) && plazasDisp == 0) {
  console.log("Incorrecto. No hay plazas disponibles");
} else if (edad < 18 && (conocPrevios || cursoIntro) && plazasDisp > 0) {
  console.log("Incorrecto. No tienes la edad minima para inscribirte");
} else if (edad >= 18 && (!conocPrevios || !cursoIntro) && plazasDisp > 0) {
  console.log(
    "Incorrecto. No dispones de los conocimientos para realizar el curso",
  );
}
