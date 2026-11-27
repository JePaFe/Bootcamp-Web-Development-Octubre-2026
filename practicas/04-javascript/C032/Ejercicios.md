# Ejercicios

## E01

Una tienda online necesita organizar diferentes colecciones de información sobre su actividad comercial.

Declaren cuatro arrays para almacenar la siguiente información:

| Array          | Elementos                                 |
| -------------- | ----------------------------------------- |
| categorias     | Informática, Hogar, Deportes, Electrónica |
| precios        | 15000, 25000, 8000, 42000                 |
| disponibilidad | true, false, true, true                   |
| carrito        | Sin elementos inicialmente                |

Muestren cada array en la consola, acompañado de un texto que permita identificarlo.

Resultado esperado

Categorías: [ 'Informática', 'Hogar', 'Deportes', 'Electrónica' ]
Precios: [ 15000, 25000, 8000, 42000 ]
Disponibilidad: [ true, false, true, true ]
Carrito: []

Pistas

- Utilicen const para declarar los arrays.
- Recuerden que los textos necesitan comillas.
- Los números y los booleanos no necesitan comillas.
- Pueden utilizar console.log() con dos argumentos.

## E02

Un cine necesita organizar las películas disponibles en su cartelera y acceder individualmente a ellas.

Declaren un array llamado peliculas con los siguientes elementos:

'Interestelar', 'Matrix', 'Gladiador', 'Avatar', 'Jurassic Park'

1. Muestren la cartelera completa.
2. Muestren la primera película.
3. Muestren la tercera película.
4. Muestren la última película.
5. Declaren una constante llamada seleccion con el valor 1.
6. Muestren la película correspondiente a esa selección utilizando la constante como índice.
7. Intenten acceder al índice 5 y observen el resultado.

Pistas

- Recuerden que el primer elemento tiene índice 0.
- La posición de un elemento y su índice no son lo mismo.
- Dentro de los corchetes pueden utilizar un número o una variable.

## E03

Una tienda tiene un inventario de productos, pero necesita reemplazar algunos de ellos y consultar información sobre la colección.

Declaren un array llamado inventario con los siguientes productos:

'Teclado', 'Mouse', 'Monitor', 'Impresora', 'Webcam'

1. Muestren el inventario original.
2. Muestren la cantidad de productos utilizando length.
3. Reemplacen "Mouse" por "Auriculares".
4. Reemplacen "Impresora" por "Micrófono".
5. Muestren el inventario actualizado.
6. Muestren el primer producto.
7. Muestren el último producto utilizando length.
8. Muestren nuevamente la cantidad de productos.

Inventario original: [ 'Teclado', 'Mouse', 'Monitor', 'Impresora', 'Webcam' ]
Cantidad de productos: 5

Inventario actualizado: [ 'Teclado', 'Auriculares', 'Monitor', 'Micrófono', 'Webcam' ]
Primer producto: Teclado
Último producto: Webcam
Cantidad de productos: 5

Pistas
- Para modificar un elemento, utilicen su índice y el operador de asignación =.
- Reemplazar un elemento existente no cambia la longitud del array.
- El último índice se obtiene restando uno a length, siempre que el array no esté vacío.

## E04

Una tienda online necesita simular cómo un cliente agrega y elimina productos de su carrito de compras.

1. Declaren un array vacío llamado carrito.
2. Muestren el carrito inicial.
3. Agreguen "Teclado", "Mouse" y "Monitor" utilizando push().
4. Muestren el carrito y la cantidad de productos.
5. Eliminen el último producto utilizando pop().
6. Almacenen y muestren el producto eliminado.
7. Agreguen "Auriculares".
8. Muestren el carrito final, la cantidad de productos y el último producto utilizando length.

Carrito inicial: []

Carrito: [ 'Teclado', 'Mouse', 'Monitor' ]
Cantidad de productos: 3

Producto eliminado: Monitor

Carrito final: [ 'Teclado', 'Mouse', 'Auriculares' ]
Cantidad de productos: 3
Último producto: Auriculares

## E05

Una academia necesita gestionar las inscripciones a un curso, evitando que un estudiante pueda inscribirse dos veces y permitiendo consultar su posición en el listado.

Partimos del siguiente array:

const inscritos = ["Laura", "Pedro", "Ana", "Diego"];

Parte 1 — Inscribir estudiantes

Declaren una función llamada inscribirEstudiante que reciba un parámetro nombre.
- Comprueben si el estudiante ya está inscrito utilizando includes().
- Si ya existe, muestren un mensaje indicando que no puede volver a inscribirse.
- Si no existe, agréguenlo utilizando push() y muestren un mensaje de confirmación.

Parte 2 — Consultar una inscripción

Declaren una función llamada consultarInscripcion que reciba un parámetro nombre.
- Busquen el índice del estudiante utilizando indexOf().
- Si no existe, muestren un mensaje informativo.
- Si existe, muestren su posición en el listado, comenzando desde uno.