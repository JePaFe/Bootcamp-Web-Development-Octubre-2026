const productos = [
  { id: 10, nombre: "Teclado", precio: 25000, stock: 12 },
  { id: 20, nombre: "Monitor", precio: 150000, stock: 2 },
  { id: 30, nombre: "Mouse", precio: 15000, stock: 0 },
];

const calcularReposicion = (producto) => {
  if (producto.stock < 5) {
    return 5 - producto.stock;
  }

  return 0;
};

const calcularCostoReposicion = (producto) => {
  const { precio } = producto;
  const unidadesAPedir = calcularReposicion(producto);
  return precio * unidadesAPedir;
};

// E05

const pedido = productos.map((producto) => {
  const { nombre } = producto;
  const unidades = calcularReposicion(producto);
  const costo = calcularCostoReposicion(producto);
  return {
    nombre,
    unidades,
    costo,
  };
});

// console.log(pedido);

let costoTotal = 0;
pedido.forEach((item) => {
  if (item.unidades > 0) {
    const { nombre, unidades, costo } = item;
    console.log(`${nombre} - Unidades: ${unidades} - Costo: $${costo}`);
    costoTotal += costo;
  }
});
console.log(`Costo total del pedido: $${costoTotal}`);

// let costoTotal = 0;

// productos.forEach((producto) => {
//   const { nombre } = producto;
//   const unidades = calcularReposicion(producto);
//   const costo = calcularCostoReposicion(producto);
//   costoTotal += costo;

//   if (unidades > 0) {
//     console.log(
//       `Producto: ${nombre} | Unidades a reponer: ${unidades} | Costo: ${costo}`,
//     );
//   } else {
//     console.log(`Producto: ${nombre} | No necesita reponer este producto`);
//   }
// });

// console.log(`Costo total del pedido: ${costoTotal}`);

// E04

const productosAReponer = productos.filter(
  (producto) => calcularReposicion(producto) > 0,
);

// console.log(`Productos a reponer: ${productosAReponer.length}`);
// for (let i = 0; i < productosAReponer.length; i++) {
//   const producto = productosAReponer[i];
//   console.log(producto.nombre);
// }

// E03

const mostrarCostoPorId = (id) => {
  const producto = productos.find((p) => p.id === id);
  if (producto) {
    const costo = calcularCostoReposicion(producto);
    console.log(`${producto.nombre} - Costo de reposición: ${costo}`);
  } else {
    console.log("Producto no encontrado");
  }
};

// mostrarCostoPorId(20);
// mostrarCostoPorId(99);

// E02

// Objeto monitor, calcularCostoReposicion, 'Costo de reposición'
const mostrarResultado = (producto, calcular, etiqueta) => {
  const resultado = calcular(producto);
  console.log(`${producto.nombre} - ${etiqueta}: ${resultado}`);
};

// mostrarResultado(productos[1], calcularReposicion, "Unidades a pedir");
// mostrarResultado(productos[1], calcularCostoReposicion, "Costo de reposición");

// E01

// for (let i = 0; i < productos.length; i++) {
//   const producto = productos[i];
//   const estado = producto.stock == 0 ? "sin Stock" : `Stock: ${producto.stock}`;
//   console.log(`${producto.nombre} - ${estado}`);
// }
