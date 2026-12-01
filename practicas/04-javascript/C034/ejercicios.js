const productos = [
  { id: 1, nombre: "Notebook", precio: 850000, stock: 5 },
  { id: 2, nombre: "Monitor", precio: 150000, stock: 8 },
  { id: 3, nombre: "Teclado", precio: 25000, stock: 12 },
];

productos[1].stock -= 6;

productos.push({ id: 4, nombre: "Mouse", precio: 15000, stock: 0 });

// for (let i = 0; i < productos.length; i++) {
//   if (productos[i].stock < 5) {
//     console.log(productos[i].nombre, productos[i].stock);
//   }
// }

// const producto1 = productos[1];

// producto1.stock -= 6;
// console.log("Productos tras resta:", productos);

// const producto2 = productos.find(p => p.id === 2);
// producto2.stock -= 6;
// console.log("Productos tras resta:", productos);

// for (let i = 0; i < productos.length; i++) {
//     const element = productos[i];
//     if (element.stock === 0) {
//         console.log(`${element.nombre} - Sin stock`);
//     } else {
//         console.log(`${element.nombre} - Stock: ${element.stock}`);
//     }
// }

// ---

// function calcularReposicion(producto) {
//   if (producto.stock < 5) {
//     return 5 - producto.stock;
//   } else {
//     return 0;
//   }
// }

// const calcularReposicion = function (producto) {
//   if (producto.stock < 5) {
//     return 5 - producto.stock;
//   } else {
//     return 0;
//   }
// };

// const calcularReposicion = (producto) => {
//   if (producto.stock < 5) {
//     return 5 - producto.stock;
//   } else {
//     return 0;
//   }
// };

const calcularReposicion = (producto) => {
  if (producto.stock < 5) {
    return 5 - producto.stock;
  }

  return 0;
};

// for (let i = 0; i < productos.length; i++) {
//   const producto = productos[i];
//   const reposicion = calcularReposicion(producto);
//   if (reposicion > 0) {
//     console.log(`${producto.nombre} - Pedir: ${reposicion}`);
//   }
// }

// function calcularCostoReposicion(producto) {
//   const { precio } = producto;
//   const unidadesAPedir = calcularReposicion(producto);
//   return precio * unidadesAPedir;
// }

// const calcularCostoReposicion = function (producto) {
//   const { precio } = producto;
//   const unidadesAPedir = calcularReposicion(producto);
//   return precio * unidadesAPedir;
// };

const calcularCostoReposicion = (producto) => {
  const { precio } = producto;
  const unidadesAPedir = calcularReposicion(producto);
  return precio * unidadesAPedir;
};

// let costoTotal = 0;
// for (let i = 0; i < productos.length; i++) {
//   const producto = productos[i];
//   costoTotal += calcularCostoReposicion(producto);
// }

// console.log(`Costo total de reposición: $${costoTotal}`);

const simularReposicion = (producto) => {
  const unidadesAPedir = calcularReposicion(producto);
  return {
    ...producto,
    stock: producto.stock + unidadesAPedir,
  };
};

for (let i = 0; i < productos.length; i++) {
  const producto = productos[i];
  const productoSimulado = simularReposicion(producto);
  if (productoSimulado.stock > producto.stock) {
    console.log(
      `${producto.nombre} - Stock actual: ${producto.stock} - Stock previsto: ${productoSimulado.stock}`,
    );
  }
}
