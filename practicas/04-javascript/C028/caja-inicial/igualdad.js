// // = Asignación de variables
// // == Comparación de igualdad
// // === Comparación de igualdad estricta

// const stock = 3; // number
// const pedido = "3"; // string

// console.log(typeof stock);
// console.log(typeof pedido);

// // Valor      3         3
// // Tipo       number    string
// console.log(stock == pedido); // true, porque == convierte tipos

// // Valor      3         3
// // Tipo       number    string
// console.log(stock === pedido); // false, porque === no convierte tipos

// ---

// != Comparación de desigualdad
// !== Comparación de desigualdad estricta

// const stock = 3; // number
// const pedido = "5"; // string

// // Valor      3         5
// // Tipo       number    string
// console.log(stock != pedido); // true, porque != convierte tipos

// // Valor      3         5
// // Tipo       number    string
// console.log(stock !== pedido); // true, porque !== no convierte tipos

// ---

// const stock = 3; // number
// const pedido = "3"; // string

// // Valor      3         3
// // Tipo       number    string
// console.log(stock != pedido); // false, porque != convierte tipos

// // Valor      3         3
// // Tipo       number    string
// console.log(stock !== pedido); // true, porque !== no convierte tipos

// ---

// const stock = 3; // number
// const pedido = 3; // number

// // Valor      3         3
// // Tipo       number    number
// console.log(stock != pedido); // false, porque != convierte tipos

// // Valor      3         3
// // Tipo       number    number
// console.log(stock !== pedido); // false, porque !== no convierte tipos

// ---

const codigoCorrecto = "PROMO10";
let codigoIngresado = "PROMO10";

console.log(codigoCorrecto === codigoIngresado); // true
console.log(codigoCorrecto !== codigoIngresado); // false

codigoIngresado = "promo10";
console.log(codigoCorrecto === codigoIngresado); // false
console.log(codigoCorrecto !== codigoIngresado); // true

codigoIngresado = "PROMO20";
console.log(codigoCorrecto === codigoIngresado); // false
console.log(codigoCorrecto !== codigoIngresado); // true