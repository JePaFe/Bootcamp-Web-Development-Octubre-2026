// const total = 28100;
// const recibido = 35000;

// if (recibido >= total) {
//   const cambio = recibido - total;
//   console.log("Pago aceptado. Cambio:", cambio);
// } else {
//   console.log("Pago insuficiente");
// }

// ---

// let total = 18000;
// let descuento = 0;

// if (total >= 20000) {
//   descuento = 1500;
// }

// let aPagar = total - descuento;
// console.log("Total:", total);
// console.log("Descuento:", descuento);
// console.log("A pagar:", aPagar);

// total = 20000;
// descuento = 0;

// if (total >= 20000) {
//   descuento = 1500;
// }

// aPagar = total - descuento;
// console.log("Total:", total);
// console.log("Descuento:", descuento);
// console.log("A pagar:", aPagar);

// total = 19000;
// descuento = 0;

// if (total >= 20000) {
//   descuento = 1500;
// }

// aPagar = total - descuento;
// console.log("Total:", total);
// console.log("Descuento:", descuento);
// console.log("A pagar:", aPagar);

// ---

let total = 18000;
let descuento = 0;

if (total >= 20000) {
  descuento = 1500;
  const totalConDescuento = total - descuento;
  console.log(
    "Has pagado " + totalConDescuento + ". Se te ha aplicado un descuento de: " + descuento,
  );
  console.log("Pagas: " + totalConDescuento);
} else {
  console.log("Pagas: " + total);
}

total = 20000;

if (total >= 20000) {
  descuento = 1500;
  const totalConDescuento = total - descuento;
  console.log(
    "Has pagado " +
      totalConDescuento +
      ". Se te ha aplicado un descuento de: " +
      descuento,
  );
  console.log("Pagas: " + totalConDescuento);
} else {
  console.log("Pagas: " + total);
}

total = 25000;

if (total >= 20000) {
  descuento = 1500;
  const totalConDescuento = total - descuento;
  console.log(
    "Has pagado " + totalConDescuento + ". Se te ha aplicado un descuento de: " + descuento,
  );
  console.log("Pagas: " + totalConDescuento);
} else {
  console.log("Pagas: " + total);
}
