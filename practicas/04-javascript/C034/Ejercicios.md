# Ejercicios

## E01

```javascript
const productos = [
  { id: 1, nombre: "Notebook", precio: 850000, stock: 5 },
  { id: 2, nombre: "Monitor", precio: 150000, stock: 8 },
  { id: 3, nombre: "Teclado", precio: 25000, stock: 12 },
];
```

1. Restá 6 al stock del Monitor.
2. Agregá con push() un Mouse con ID 4, precio 15000 y stock 0.
3. Recorré productos con for. Mostrá el nombre y el stock de cada producto que tenga menos de 5 unidades. Usá console.log() con argumentos separados.
4. Ejecutá el archivo y compará la salida:

Monitor - Stock: 2
Mouse - Stock: 0

## E02

1. Agregá un segundo for que recorra todos los productos.
2. Si el stock de un producto es 0, mostrá su nombre seguido de - Sin stock. En los demás casos, mostrá su nombre seguido de - Stock: y la cantidad. Armá cada mensaje con un template literal.
3. Ejecutá el archivo y comprobá que el segundo listado sea este:

Notebook - Stock: 5
Monitor - Stock: 2
Teclado - Stock: 12
Mouse - Sin stock

## E03

1. Creá una función flecha calcularReposicion que reciba un producto. Si tiene menos de 5 unidades, devolvé las unidades que le faltan para llegar a 5. Si tiene 5 o más, devolvé 0.
2. Agregá un for que llame a la función para cada producto. Mostrá el nombre y las unidades a pedir solo si el resultado es mayor que 0.
3. Ejecutá el archivo y comprobá que el nuevo listado muestre:

Monitor - Pedir: 3
Mouse - Pedir: 5

## E04

1. Creá una función flecha calcularCostoReposicion que reciba un producto. Extraé precio con desestructuración y devolvé el costo de reponer ese producto. Reutilizá calcularReposicion() para saber cuántas unidades hay que pedir.
2. Recorré los productos y acumulá el costo de todos los pedidos. Antes del recorrido, creá una variable costoTotal con valor 0.
3. Mostrá el total con un template literal. Ejecutá el archivo y comprobá que la última línea sea:

Costo total de reposición: $525000

## E05

1. Creá una función flecha simularReposicion que reciba un producto. Usá calcularReposicion() para calcular cuántas unidades llegarían.
2. Devolvé una copia del producto con ... . En la copia, el nuevo stock debe ser el stock actual más las unidades que llegarían.
3. Recorré productos. Para cada producto, llamá a simularReposicion() y compará el stock original con el de la copia. Mostrá solo los productos cuyo stock aumentaría.
4. Ejecutá el archivo y compará el nuevo listado con este:

Monitor - Stock actual: 2 - Stock previsto: 5
Mouse - Stock actual: 0 - Stock previsto: 5