// const producto1 = "Teclado";
// const producto2 = "Mouse";
// const producto3 = "Monitor";
// const producto4 = "Auriculares";
// const producto5 = "Webcam";

// console.log(producto1);
// console.log(producto2);
// console.log(producto3);
// console.log(producto4);
// console.log(producto5);

// const productos = ["Teclado", "Mouse", "Monitor", "Auriculares", "Webcam"];

// console.log(productos);

// // ---

// const estudiantes = ["Carlos", "Mario", "Monica"];

// const precios = [25000, 12000, 150000];

// const estados = [true, false, true];

// const pedidos = [];

// E01

// const categorias = ["Informática", "Hogar", "Deportes", "Electrónica"];
// const precios = [15000, 25000, 8000, 42000];
// const disponibilidad = [true, false, true, true];
// const carrito = [];

// console.log("Categorías:", categorias);
// console.log("Precios:", precios);
// console.log("Disponibilidad:", disponibilidad);
// console.log("Carrito:", carrito);

// ---

// // Indice              0         1         2          3             4
// const productos = ["Teclado", "Mouse", "Monitor", "Auriculares", "Webcam"];
// // Posicion o Elemento
// //                     1         2         3          4             5

// console.log(productos);

// // const SegundoProducto = 1;

// // console.log(productos[0]);
// // console.log(productos[SegundoProducto]);
// // console.log(productos[2]);
// // console.log(productos[3]);
// // console.log(productos[4]);

// console.log(productos[5]);
// console.log(productos[10]);
// console.log(productos[-1]);

// E02

// const peliculas = ["Interestelar", "Matrix", "Gladiador", "Avatar", "Jurassic Park"];

// console.log("Cartelera completa:", peliculas);
// console.log("Primera película:", peliculas[0]);
// console.log("Tercera película:", peliculas[2]);
// console.log("Última película:", peliculas[4]);

// const seleccion = 1;
// console.log("Película seleccionada:", peliculas[seleccion]);

// console.log("Accediendo al índice 5:", peliculas[5]);

// const peliculas = [
//   "Interstellar",
//   "Matrix",
//   "Gladiador",
//   "Avatar",
//   "Jurassic Park",
// ];

// for (let index = 0; index <= 4; index++) {
//   console.log("Pelicula:", peliculas[index]);
// }

// ---

// const productos = ["Teclado", "Mouse", "Monitor"];
// // productos = ["Monitor", "Webcam"]; // No se puede reasignar un array declarado con const

// console.log(productos);

// productos[1] = "Auriculares";

// console.log(productos);

// ---

// // Indices         0        1        2         3
// const colores = ["Rojo", "Verde", "Azul", "Amarillo"];

// console.log("Colores disponibles:", colores);
// console.log("Cantidad de colores:", colores.length);

// console.log("Primer color:", colores[0]);

// console.log("Último color:", colores[3]);

// console.log("Último color:", colores[colores.length]); // undefined
// //                                             4
// console.log("Último color:", colores[colores.length - 1]);

// //                            4
// for (let i = 0; i < colores.length; i++) {
//   console.log("Color:", colores[i]);
// }

// E03

// const inventario = ["Teclado", "Mouse", "Monitor", "Impresora", "Webcam"];

// console.log("Inventario original:", inventario);
// console.log("Cantidad de productos:", inventario.length);

// inventario[1] = "Auriculares";
// inventario[3] = "Micrófono";

// console.log("Inventario actualizado:", inventario);
// console.log("Primer producto:", inventario[0]);
// console.log("Último producto:", inventario[inventario.length - 1]);
// console.log("Cantidad de productos:", inventario.length);

// ---

// const productos = ["Teclado", "Mouse"];

// console.log("Productos:", productos);

// // productos[2] = "Monitor";
// // productos[productos.length] = "Monitor";
// productos.push("Monitor");

// console.log("Productos actualizados:", productos);

// --- Carrito de compras

// const carrito = [];

// carrito.push("Teclado");
// carrito.push("Monitor");

// console.log(carrito);

// ---

// const productos = ["Teclado", "Mouse", "Monitor"];

// console.log("Productos antes de pop:", productos);

// const eliminado = productos.pop();
// console.log("Producto eliminado:", eliminado);

// console.log("Productos después de pop:", productos);
// console.log('Cantidad de productos:', productos.length)

// E04 - Carrito de compras

// const carrito = [];
// console.log("Carrito inicial:", carrito);

// // carrito.push("Teclado");
// // carrito.push("Mouse");
// // carrito.push("Monitor");

// carrito.push("Teclado", "Mouse", "Monitor");

// console.log("Carrito:", carrito);
// console.log("Cantidad de productos:", carrito.length);

// const eliminado = carrito.pop();
// console.log("Producto eliminado:", eliminado);

// carrito.push("Auriculares");

// console.log("Carrito final:", carrito);
// console.log("Cantidad de productos:", carrito.length);
// console.log("Último producto:", carrito[carrito.length - 1]);

// ---

// const productos = ["Teclado", "Mouse", "Monitor", "Webcam"];

// // console.log(productos[0]);
// // console.log(productos[1]);
// // console.log(productos[2]);
// // console.log(productos[3]);

// //                              4
// for (let i = 0; i < productos.length; i++) {
//   console.log(productos[i]);
// }

// ---

// const productos = ["Teclado", "Mouse", "Monitor", "Webcam", "Monitor", "Notebook"];

// // console.log(productos.includes("Mouse"));
// // console.log(productos.includes("Auriculares"));

// // const productoBuscado = "Mouse";

// // if (productos.includes(productoBuscado)) {
// //   console.log("Producto disponible");
// // } else {
// //   console.log("Producto no disponible");
// // }

// console.log(productos.indexOf("Monitor"));
// console.log(productos.indexOf("Auriculares"));
// console.log(productos.lastIndexOf("Monitor"));
// console.log(productos.lastIndexOf("Auriculares"));

// E05

const inscritos = ["Laura", "Pedro", "Ana", "Diego"];

function inscribirEstudiante(nombre) {
  if (inscritos.includes(nombre)) {
    console.log(nombre + " ya está inscrita/o.");
  } else {
    inscritos.push(nombre);
    console.log(nombre + " ha sido inscrita/o.");
  }
}

// inscribirEstudiante("Laura");
// inscribirEstudiante("Carlos");
// inscribirEstudiante("Sofía");
// inscribirEstudiante("Carlos");

function consultarInscripcion(nombre) {
  const indice = inscritos.indexOf(nombre);
  if (indice === -1) {
    console.log(nombre + " no está inscrita/o.");
  } else {
    console.log(
      nombre + " está en la posición " + (indice + 1) + " del listado.",
    );
  }
}

consultarInscripcion("Ana");
consultarInscripcion("Laura");
consultarInscripcion("Sofía");
consultarInscripcion("Mario");
