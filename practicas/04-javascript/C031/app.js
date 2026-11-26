//              1
// for (let i = 1; i <= 20; i++) {
//   console.log(i);
// }

// E01

// const cantidadCajas = 8;
// const codigoEnvio = "ENV";

// for (let i = 1; i <= cantidadCajas; i++) {
//   console.log(codigoEnvio + "-" + i);
// }

// ---

// for (let i = 1; i <= 6; i++) {
//   if (i % 2 === 0) {
//     console.log(i + ' es par');
//   } else {
//     console.log(i + ' es impar');
//   }
// }

// E02

// const cantidadDias = 15;

// for (let dia = 1; dia <= cantidadDias; dia++) {
//   if (dia % 5 === 0) {
//     console.log("Día " + dia + ": 20 % de descuento");
//   } else if (dia % 3 === 0) {
//     console.log("Día " + dia + ": 10 % de descuento");
//   } else {
//     console.log("Día " + dia + ": Sin descuento");
//   }
// }

// ---

// function mostrarEncabezado() {
//   console.log("====================");
//   console.log("MI TIENDA ONLINE!!!");
//   console.log("====================");
// }

// mostrarEncabezado();

// console.log("Listado de productos");

// mostrarEncabezado();

// console.log("Detalle del producto");

// mostrarEncabezado();

// console.log("Resumen de compra");

// ---

// function saludar() {
//   console.log("¡Hola! Bienvenido a mi tienda online.");
// }

// saludar();
// saludar();
// saludar();

// E03

// function mostrarEncabezado() {
//   console.log("========================");
//   console.log("       MI TIENDA");
//   console.log("========================");
// }

// function mostrarPie() {
//   console.log("------------------------");
//   console.log("Gracias por su compra");
// }

// mostrarEncabezado();
// console.log("Compra: 001");
// console.log("Importe: $15000");
// mostrarPie();

// mostrarEncabezado();
// console.log("Compra: 002");
// console.log("Importe: $20000");
// mostrarPie();

// mostrarEncabezado();
// console.log("Compra: 003");
// console.log("Importe: $30000");
// mostrarPie();

// ---

// function saludar(nombre) {
//   console.log("¡Hola! " + nombre);
// }

// const nombre1 = "Maria";
// let nombre2 = "Juan";

// saludar(nombre1);
// saludar(nombre2);
// saludar("Pedro");

// E04

// function convertirHorasAMinutos(horas) {
//   const minutos = horas * 60;
//   console.log(horas + " horas equivalen a " + minutos + " minutos");
// }

// // const duracion = 4;
// convertirHorasAMinutos(duracion);
// convertirHorasAMinutos(1);
// convertirHorasAMinutos(2);
// convertirHorasAMinutos(3);
// convertirHorasAMinutos(1.5);
// convertirHorasAMinutos(0);

// ---

// function mostrarProducto(nombre, precio) {
//   console.log("Producto: " + nombre);
//   console.log("Precio: $" + precio);
// }

// mostrarProducto("Camisa", 2500);
// mostrarProducto("Pantalón", 4000);

// E05

// function mostrarCompra(producto, precioUnitario, cantidad) {
//   const importeTotal = precioUnitario * cantidad;
//   console.log("Producto: " + producto);
//   console.log("Precio unitario: $" + precioUnitario);
//   console.log("Cantidad: " + cantidad);
//   console.log("Importe total: $" + importeTotal);
// }

// mostrarCompra("Teclado", 25000, 2);
// mostrarCompra("Mouse", 15000, 1);
// mostrarCompra("Monitor", 80000, 3);

// E06

// function comprobarAcceso(nombre, edad, entradaValida, estaBloqueado) {
//   // Si tiene 18 años o más, entrada válida y no está bloqueado, permite el acceso
//   if (edad >= 18 && entradaValida && !estaBloqueado) {
//     console.log(nombre + ": acceso permitido");
//   } else {
//     console.log(nombre + ": acceso denegado");
//   }
// }

// comprobarAcceso("Carlos", 25, true, false);
// comprobarAcceso("Laura", 17, true, false);
// comprobarAcceso("Mario", 18, true, false);
// comprobarAcceso("Pedro", 30, false, false);
// comprobarAcceso("Ana", 22, true, true);

// ---

// function sumar(a, b) {
//   const resultado = a + b;
//   return resultado;
// }

// function sumar(a, b) {
//   return a + b;

//   console.log("Operación finalizada"); // Esto no se ejecutará porque está después del return
// }

// const total1 = sumar(3, 5);
// console.log("Total 1:", total1);

// const total2 = sumar(10, 20);
// console.log("Total 2:", total2 * 2);

// E07

// function calcularPrecioFinal(precio, porcentajeDescuento) {
//   const descuento = (precio * porcentajeDescuento) / 100;
//   const precioFinal = precio - descuento;
//   return precioFinal;
// }

// const precio1 = calcularPrecioFinal(10000, 10);
// console.log("Precio final:", precio1);

// const precio2 = calcularPrecioFinal(25000, 20);
// console.log("Precio final:", precio2);

// const precio3 = calcularPrecioFinal(5000, 0);
// console.log("Precio final:", precio3);

// const precio4 = calcularPrecioFinal(8000, 50);
// console.log("Precio final:", precio4);

// const precio5 = calcularPrecioFinal(10000, 100);
// console.log("Precio final:", precio5);

// const importePor3Unidades = precio1 * 3;
// console.log("Importe por 3 unidades:", importePor3Unidades);

// ---

// Scope, alcance de variables

// const nombreTienda = "Mi tienda";

// function mostrarProducto(producto) {
//   const mensaje = "Producto: " + producto;

//   console.log(nombreTienda);
//   console.log(mensaje);
// }

// mostrarProducto("Teclado");

// // console.log(mensaje); // Esto generará un error porque mensaje está fuera del alcance de la función

// --

// function calcularDoble(numero) {
//   const resultado = numero * 2;

//   return resultado;
// }

// const doble = calcularDoble(5);

// console.log(doble);

// ---

const precioUnitario = 5000;

function calcularImporte(cantidad) {
  const importe = precioUnitario * cantidad;
  return importe;
}

const importe = calcularImporte(3);

console.log(importe);
