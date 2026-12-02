# Ejercicios

## E01

1. Recorré productos con for. En cada vuelta, guardá el producto actual en una constante.
2. Usá un ternario para guardar su estado en estado. Si tiene 0 unidades, guardá Sin stock. Si tiene unidades, guardá Stock: seguido de la cantidad.
3. Mostrá el nombre y el estado en una sola línea con un template literal. Ejecutá el archivo y compará la salida:

Teclado - Stock: 12
Monitor - Stock: 2
Mouse - Sin stock

## E02

1. Creá mostrarResultado(producto, calcular, etiqueta). Llamá a calcular con el producto y guardá el número que devuelve.
2. Mostrá en una línea el nombre del producto, la etiqueta y el resultado.
3. Probá la misma función dos veces con el Monitor (productos[1]). En la primera llamada, pasá calcularReposicion y la etiqueta "Unidades a pedir". En la segunda, pasá calcularCostoReposicion y la etiqueta "Costo de reposición".

Monitor - Unidades a pedir: 3
Monitor - Costo de reposición: 450000

## E03

1. Creá una función mostrarCostoPorId(id). Dentro, usá find() para buscar el producto cuyo id coincida con el parámetro.
2. Si lo encontrás, usá calcularCostoReposicion() y mostrá el nombre y el costo. Si la búsqueda devuelve undefined, mostrá Producto no encontrado.
3. Probá con mostrarCostoPorId(20) y mostrarCostoPorId(99). Compará la salida:

Monitor - Costo de reposición: 450000
Producto no encontrado

## E04

1. Usá filter() para crear productosAReponer. Incluí un producto solo si calcularReposicion(producto) devuelve un número mayor que 0.
2. Mostrá la cantidad de productos seleccionados. Después, recorré productosAReponer con for y mostrá el nombre de cada uno.
3. Ejecutá el archivo y compará la salida de E04:

Productos a reponer: 2
Monitor
Mouse

## E05

1. Creá un array pedido con map(). En el callback, extraé nombre con desestructuración.
2. Por cada producto, devolvé un objeto con tres propiedades: nombre, unidades y costo. Usá calcularReposicion() para las unidades y calcularCostoReposicion() para el costo.
3. Mostrá pedido con console.log() y compará los datos:

```javascript
[
  { nombre: "Monitor", unidades: 3, costo: 450000 },
  { nombre: "Mouse", unidades: 5, costo: 75000 },
];
```

## E06

1. Antes de recorrer pedido, creá una variable costoTotal con valor 0.
2. Recorré pedido con forEach(). Por cada elemento, mostrá el nombre, las unidades y el costo en una línea. Sumá ese costo a costoTotal.
3. Mostrá el total después del recorrido. Ejecutá el archivo y compará la salida de E06:

Monitor - Unidades: 3 - Costo: $450000
Mouse - Unidades: 5 - Costo: $75000
Costo total del pedido: $525000