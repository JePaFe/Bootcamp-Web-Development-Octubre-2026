# Ejercicios

## E01

Un depósito necesita generar etiquetas para identificar las cajas de un envío.

1. Declaren una constante cantidadCajas con valor 8.
2. Declaren una constante codigoEnvio con valor "ENV".
3. Utilicen un bucle for para generar una etiqueta por cada caja.
4. Muestren las etiquetas en la consola.
5. Modifiquen los valores iniciales y comprueben los resultados.

ENV-1
ENV-2
ENV-3
ENV-4
ENV-5
ENV-6
ENV-7
ENV-8

## E02

Una tienda online quiere generar un calendario de promociones durante los primeros 15 días del mes.

| Días              | Promoción         |
| ----------------- | ----------------- |
| Múltiplos de 5    | 20 % de descuento |
| Múltiplos de 3    | 10 % de descuento |
| Resto de los días | Sin descuento     |

Si un día cumple ambas condiciones, se aplica únicamente el descuento mayor.

1. Declaren una constante cantidadDias con valor 15.
2. Utilicen un bucle for para recorrer los días.
3. Utilicen if, else if y else para determinar la promoción.
4. Muestren el número de día y el descuento correspondiente.
5. Modifiquen la cantidad de días a 30 y comprueben los resultados.

Día 1: sin descuento
Día 2: sin descuento
Día 3: descuento del 10%
Día 4: sin descuento
Día 5: descuento del 20%
Día 6: descuento del 10%
Día 7: sin descuento
Día 8: sin descuento
Día 9: descuento del 10%
Día 10: descuento del 20%
Día 11: sin descuento
Día 12: descuento del 10%
Día 13: sin descuento
Día 14: sin descuento
Día 15: descuento del 20%

## E03

Una tienda necesita mostrar tickets de compra en la consola. Todos los tickets tienen el mismo encabezado y el mismo pie, pero corresponden a diferentes compras.

1. Declaren una función llamada mostrarEncabezado que muestre el encabezado del ticket.
2. Declaren otra función llamada mostrarPie que muestre el mensaje de agradecimiento.
3. Generen tres tickets invocando ambas funciones.
4. Entre el encabezado y el pie, muestren el número de compra y su importe mediante console.log().
5. Modifiquen el mensaje de agradecimiento y comprueben que cambia en los tres tickets.

========================
MI TIENDA
========================
Compra: 001
Importe: $15000

---

Gracias por su compra

## E04

Una aplicación de gestión de actividades necesita convertir diferentes duraciones expresadas en horas a minutos.

Queremos realizar todas las conversiones utilizando una misma función.

1. Declaren una función llamada convertirHorasAMinutos.
2. La función debe recibir un parámetro llamado horas.
3. Dentro de la función, calculen la cantidad de minutos.
4. Muestren las horas y los minutos correspondientes.
5. Invoquen la función con diferentes argumentos.
6. Declaren una variable llamada duracion con valor 4 e invoquen la función utilizando esa variable como argumento.

1 horas equivalen a 60 minutos
2 horas equivalen a 120 minutos
3 horas equivalen a 180 minutos
1.5 horas equivalen a 90 minutos
0 horas equivalen a 0 minutos
4 horas equivalen a 240 minutos

Por ahora no nos preocuparemos por distinguir singular y plural en el mensaje.

## E05

Una tienda necesita calcular el importe de diferentes compras. Para cada compra conocemos el nombre del producto, su precio unitario y la cantidad de unidades.

Queremos utilizar una misma función para procesar todas las compras.

1. Declaren una función llamada mostrarCompra.
2. La función debe recibir tres parámetros: producto, precioUnitario y cantidad.
3. Calculen el importe total dentro de la función.
4. Muestren el nombre del producto, su precio unitario, la cantidad y el importe total.
5. Invoquen la función con los datos de los casos de prueba.

Producto: Teclado
Precio unitario: $25000
Cantidad: 2
Importe total: $50000

## E06

Una empresa organiza un evento y necesita comprobar si una persona puede ingresar.

Los requisitos son:

- Tener al menos 18 años.
- Tener una entrada válida.
- No estar bloqueada.

La función debe mostrar el nombre de la persona y si tiene permitido ingresar.

1. Declaren una función llamada comprobarAcceso.
2. La función debe recibir cuatro parámetros: nombre, edad, entradaValida y estaBloqueado.
3. Utilicen un condicional y los operadores lógicos necesarios para comprobar los requisitos.
4. Muestren el nombre de la persona y el resultado.
5. Invoquen la función con los diferentes casos de prueba.

Carlos: acceso permitido
Laura: acceso denegado
Mario: acceso permitido
Pedro: acceso denegado
Ana: acceso denegado

| Nombre | Edad | Entrada válida | Bloqueado | Resultado |
| ------ | ---- | -------------- | --------- | --------- |
| Carlos | 25   | true           | false     | Permitido |
| Laura  | 17   | true           | false     | Denegado  |
| Mario  | 18   | true           | false     | Permitido |
| Pedro  | 30   | false          | false     | Denegado  |
| Ana    | 22   | true           | true      | Denegado  |

## E07

Una tienda necesita calcular el precio final de diferentes productos aplicando un porcentaje de descuento.

A diferencia de los ejercicios anteriores, queremos obtener el precio final para poder utilizarlo posteriormente en otras operaciones.

1. Declaren una función llamada calcularPrecioFinal.
2. La función debe recibir dos parámetros: precio y porcentajeDescuento.
3. Calculen el importe del descuento.
4. Calculen el precio final.
5. Devuelvan el precio final utilizando return.
6. Invoquen la función y almacenen los resultados en variables.
7. Muestren los resultados desde fuera de la función.
8. Utilicen uno de los resultados para calcular el importe de una compra de tres unidades.

| Precio | Descuento | Precio final esperado |
| ------ | --------- | --------------------- |
| $10000 | 10 %      | $9000                 |
| $25000 | 20 %      | $20000                |
| $5000  | 0 %       | $5000                 |
| $8000  | 50 %      | $4000                 |
| $10000 | 100 %     | $0                    |

Precio final: $9000
Precio final: $20000
Precio final: $5000
Precio final: $4000
Precio final: $0

Importe por 3 unidades: $27000
