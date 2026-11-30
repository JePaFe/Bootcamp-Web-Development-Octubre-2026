// Datos del producto
// const nombre = "Teclado";
// const precio = 25000;
// const stock = 10;
// const disponible = true;

// Array de producto
// const producto = ["Teclado", 25000, 10, true];

// const producto = {
//   nombre: "Teclado",
//   precio: 25000,
//   stock: 10,
//   disponible: true,
// };

// console.log(producto);

// E01: Objeto producto y objeto configuracion

// const producto = {
//   nombre: "Monitor",
//   marca: "Samsung",
//   precio: 150000,
//   stock: 8,
//   disponible: true,
//   categoria: "Informática",
// };

// console.log(producto);

// const configuracion = {};
// console.log(configuracion);

// ---

// const producto = {
//   nombre: "Teclado",
//   precio: 25000,
//   stock: 10,
//   disponible: true,
// };

// console.log("Nombre:", producto.nombre);
// console.log("Precio:", producto.precio);

// console.log("Stock:", producto["stock"]);

// const propiedad = "disponible";
// console.log("Disponible:", producto[propiedad]);

// console.log(producto.marca);
// console.log(producto["categoria"]);

// E02: Objeto usuario

// const usuario = {
//   nombre: "Laura",
//   apellido: "García",
//   edad: 28,
//   email: "laura@example.com",
//   ciudad: "Madrid",
//   activo: true,
// };

// console.log("Nombre completo:", usuario.nombre + " " + usuario.apellido);
// console.log("Nombre y apellido (2):", usuario["nombre"], usuario["apellido"]);

// console.log("Edad:", usuario.edad);
// console.log("Email:", usuario.email);

// console.log("Ciudad:", usuario["ciudad"]);

// const campo = "activo";
// console.log("Activo:", usuario[campo]);

// console.log("Teléfono:", usuario.telefono);

// for (const propiedad in usuario) {
//   console.log(propiedad, ":", usuario[propiedad]);
// }

// ---

// const producto = {
//   nombre: "Teclado",
//   precio: 25000,
//   stock: 10,
// };

// console.log("Producto original:", producto);

// producto.precio = 28000;
// producto.stock = 8;

// // producto["precio"] = 28000;
// // producto["stock"] = 8;

// // // producto.stock = producto.stock - 2;
// // producto.stock -= 2;
// // console.log("Producto final:", producto);

// producto.marca = "Logitech";
// console.log(producto.marca);

// // const key = "categoria";
// // producto[key] = "Informática";

// console.log("Producto actualizado:", producto);

// E03: Actualización de producto

// const producto = {
//   codigo: "P001",
//   nombre: "Auriculares",
//   precio: 40000,
//   stock: 5,
// };

// console.log("Producto original:", producto);

// // producto.stock = producto.stock + 10;
// producto.stock += 10;
// console.log("Stock después de recibir mercancía:", producto.stock);

// producto.stock -= 3;
// console.log("Stock después de la venta:", producto.stock);

// // producto.precio += (producto.precio * 10) / 100;
// producto.precio *= 1.1;
// console.log("Precio después del aumento del 10%:", producto.precio);

// producto.categoria = "Audio";
// producto.disponible = producto.stock > 0;

// const campo = "marca";
// producto[campo] = "Sony";

// console.log("Producto actualizado:", producto);

// ---

// const pedido1 = {
//   producto: "Teclado",
//   precio: 2500,
//   cantidad: 4,
// };

// const pedido2 = {
//   producto: "Mouse",
//   precio: 1500,
//   cantidad: 3,
// };

// function calcularTotal(pedido) {
//   return pedido.precio * pedido.cantidad;
// }

// console.log(calcularTotal(pedido1));
// console.log(calcularTotal(pedido2));

// E04: Presupuestos con descuento

// const presupuesto1 = {
//   cliente: "Laura",
//   servicio: "Diseño web",
//   precioHora: 15000,
//   horas: 10,
// };

// const presupuesto2 = {
//   cliente: "Carlos",
//   servicio: "Mantenimiento web",
//   precioHora: 10000,
//   horas: 5,
// };

// function calcularSubtotal(presupuesto) {
//   return presupuesto.precioHora * presupuesto.horas;
// }

// // function calcularDescuento(subtotal) {
// //   if (subtotal < 100000) {
// //     return 0;
// //   } else if (subtotal < 200000) {
// //     return subtotal * 0.1;
// //   } else {
// //     return subtotal * 0.15;
// //   }
// // }

// function calcularDescuento(subtotal) {
//   if (subtotal >= 200000) {
//     return subtotal * 0.15;
//   } else if (subtotal >= 100000) {
//     return subtotal * 0.1;
//   }

//   return 0;
// }

// function mostrarPresupuesto(presupuesto) {
//   const subtotal = calcularSubtotal(presupuesto);
//   const descuento = calcularDescuento(subtotal);
//   const total = subtotal - descuento;
//   console.log("Cliente:", presupuesto.cliente);
//   console.log("Servicio:", presupuesto.servicio);
//   console.log("Subtotal:", subtotal);
//   console.log("Descuento:", descuento);
//   console.log("Total:", total);
// }

// // function mostrarPresupuesto(presupuesto) {
// //   const subtotal = calcularSubtotal(presupuesto);
// //   const descuento = calcularDescuento(subtotal);
// //   const total = subtotal - descuento;
// //   for (const propiedad in presupuesto) {
// //     console.log(propiedad + ": " + presupuesto[propiedad]);
// //   }
// //   console.log("Subtotal: " + subtotal);
// //   console.log("Descuento: " + descuento);
// //   console.log("Total: " + total);
// // }

// mostrarPresupuesto(presupuesto1);
// mostrarPresupuesto(presupuesto2);

// ---

// const productos = ["Teclado", "Mouse"];

// console.log(productos.length);

// productos.push("Monitor");

// console.log(productos);

// ---

// const usuario = {
//   nombre: "Laura",
//   edad: 28,

//   saludar: function() {
//     console.log("Hola!!!", this.nombre);
//   }
// };

// console.log(usuario.nombre);

// usuario.saludar();

// E05: Cuenta bancaria con métodos

// const cuenta = {
//   titular: "Carlos",
//   numero: "001234",
//   saldo: 50000,

//   consultarSaldo: function () {
//     console.log("Titular:", this.titular);
//     console.log("Saldo:", this.saldo);
//   },

//   depositar: function (importe) {
//     if (importe > 0) {
//       this.saldo += importe;
//       console.log("Depósito realizado. Nuevo saldo:", this.saldo);
//     } else {
//       console.log("Importe inválido.");
//     }
//   },

//   retirar: function (importe) {
//     if (importe > 0) {
//       if (this.saldo >= importe) {
//         this.saldo -= importe;
//         console.log("Retiro realizado. Nuevo saldo:", this.saldo);
//       } else {
//         console.log("Saldo insuficiente.");
//       }
//     } else {
//       console.log("Importe inválido.");
//     }
//   },
// };

// cuenta.consultarSaldo();

// cuenta.depositar(20000);
// cuenta.depositar(-5000);

// cuenta.retirar(15000);
// cuenta.retirar(80000);
// cuenta.retirar(0);

// cuenta.consultarSaldo();

// ---

// const usuario = {
//   nombre: "Laura",
//   edad: 28,

//   saludar() {
//     console.log("Hola!!!", this.nombre);
//   }
// };

// usuario.saludar();

// ---

// const producto1 = {
//   nombre: "Teclado",
//   precio: 25000,
//   stock: 10,
// };

// const producto2 = {
//   nombre: "Mouse",
//   precio: 15000,
//   stock: 5,
// };

// const producto3 = {
//   nombre: "Monitor",
//   precio: 150000,
//   stock: 3,
// };

// const productos = [producto1, producto2, producto3];

// console.log(productos);

// ---

const productos = [
  {
    nombre: "Teclado",
    precio: 25000,
    stock: 10,
  },
  {
    nombre: "Mouse",
    precio: 15000,
    stock: 5,
  },
  {
    nombre: "Monitor",
    precio: 150000,
    stock: 3,
  },
];

// console.log(productos);
// console.log(productos.length);

// const numeros = [1, 2, 3, 4, 5];
// console.log(numeros[2]);

console.log(productos[1]);