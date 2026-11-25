# Ejercicios

## E01

Una persona tiene una cuenta con un saldo inicial de 25000. Durante el día realiza los siguientes movimientos:

| Movimiento       | Importe |
| ---------------- | ------- |
| Saldo inicial    | 25000   |
| Depósito         | +15000  |
| Compra           | −8500   |
| Depósito         | +5000   |
| Pago de servicio | −12000  |

1. Declaren una variable saldo con el valor inicial.
2. Utilicen los operadores de asignación correspondientes para realizar cada movimiento.
3. Muestren el saldo después de cada operación.
4. Al finalizar, muestren el saldo final.

Saldo inicial: 25000
Después del depósito: 40000
Después de la compra: 31500
Después del segundo depósito: 36500
Después del pago: 24500
Saldo final: 24500

## E02

1. Declaren las cuatro constantes.

```js
const a = 10;
const b = "10";
const c = 20;
const d = "20";
```

2. Antes de ejecutar el código, piensen qué resultado devolverá cada comparación: true o false.
3. Escriban las comparaciones y ejecútenlas.
4. Comprueben si los resultados coinciden con sus predicciones.
5. Intenten explicar por qué obtuvieron cada resultado.

```js
console.log(a == b); // true
console.log(a === b); // false
console.log(a != b); // false
console.log(a !== b); // true

console.log(a == c); // false
console.log(a !== c); // true

console.log(b === d); // false
console.log(c == d); // true
console.log(c !== d); // true

console.log(a >= 10); // true
console.log(c < a); // fase
console.log(a <= c); // true
```

# E03

Un servicio técnico cobra 15000 por revisar un producto.

Si el producto fue comprado hace 12 meses o menos, la garantía cubre completamente el costo de la revisión. En caso contrario, el cliente debe pagar el importe completo.

1. Declaren una variable mesesDesdeCompra con valor inicial de 8.
2. Declaren una constante costoRevision con valor de 15000.
3. Declaren una variable importeAPagar.
4. Utilicen if y else para determinar si corresponde aplicar la garantía y cuánto debe pagar el cliente.
5. Muestren el estado de la garantía y el importe a pagar.

Resultado esperado para 8 meses:

Garantía vigente
Importe a pagar: 0

| Meses desde la compra | Garantía | Importe a pagar |
| --------------------- | -------- | --------------- |
| 0                     | Vigente  | 0               |
| 8                     | Vigente  | 0               |
| 12                    | Vigente  | 0               |
| 13                    | Vencida  | 15000           |
| 24                    | Vencida  | 15000           |

## E04

Una empresa de electricidad establece tres tarifas según el consumo mensual del cliente.

| Consumo mensual            | Precio por kWh |
| -------------------------- | -------------- | ------------------------------- |
| Hasta 100 kWh inclusive    | 80             | consumo <= 100                  |
| Más de 100 y hasta 300 kWh | 120            | consumo > 100 && consumo <= 300 |
| Más de 300 kWh             | 150            |

Para simplificar el ejercicio, la tarifa correspondiente se aplica a todo el consumo mensual.

1. Declaren una variable consumo con valor inicial de 250.
2. Declaren una variable precioPorKwh.
3. Utilicen if, else if y else para determinar la tarifa correspondiente.
4. Calculen el importe total de la factura.
5. Muestren el consumo, el precio por kWh y el importe total.

Resultado esperado para 250 kWh
Consumo: 250 kWh
Precio por kWh: 120
Importe total: 30000

| Consumo | Precio por kWh | Importe total |
| ------- | -------------- | ------------- |
| 0       | 80             | 0             |
| 50      | 80             | 4000          |
| 100     | 80             | 8000          |
| 101     | 120            | 12120         |
| 250     | 120            | 30000         |
| 300     | 120            | 36000         |
| 301     | 150            | 45150         |
| 500     | 150            | 75000         |

## E05

Una institución educativa ofrece becas a estudiantes que cumplan simultáneamente los siguientes requisitos:

| Requisito          | Condición       |
| ------------------ | --------------- |
| Edad               | 18 años o más   |
| Promedio académico | 7 o superior    |
| Asistencia         | 80 % o superior |

Si alguno de los requisitos no se cumple, la beca no se concede.

1. Declaren las variables edad, promedio y asistencia con los valores iniciales 20, 8 y 90 respectivamente.
2. Construyan una condición que compruebe los tres requisitos utilizando el operador &&.
3. Muestren "Beca aprobada" o "Beca rechazada", según corresponda.
4. Comprueben los siguientes casos de prueba.

| Edad | Promedio | Asistencia | Resultado esperado |
| ---- | -------- | ---------- | ------------------ |
| 20   | 8        | 90         | Aprobada           |
| 18   | 7        | 80         | Aprobada           |
| 17   | 9        | 95         | Rechazada          |
| 22   | 6        | 90         | Rechazada          |
| 25   | 9        | 75         | Rechazada          |
| 16   | 5        | 60         | Rechazada          |

## E06

Una empresa ofrece atención al cliente mediante dos canales: atención telefónica y chat online.

El servicio está disponible cuando al menos uno de los canales está activo. Sin embargo, si el sistema se encuentra en mantenimiento, no se puede ofrecer atención por ningún canal.

1. Declaren las siguientes variables booleanas:

```javascript
let telefonoDisponible = true;
let chatDisponible = false;
let enMantenimiento = false;
```

2. Comprueben si al menos uno de los canales está disponible.
3. Comprueben que el sistema no esté en mantenimiento.
4. Muestren "Atención disponible" o "Atención no disponible".
5. Comprueben los siguientes casos de prueba.

| Teléfono | Chat  | Mantenimiento | Resultado esperado |
| -------- | ----- | ------------- | ------------------ |
| true     | true  | false         | Disponible         |
| true     | false | false         | Disponible         |
| false    | true  | false         | Disponible         |
| false    | false | false         | No disponible      |
| true     | true  | true          | No disponible      |
| false    | true  | true          | No disponible      |

## E07

Una academia ofrece un curso con los siguientes requisitos de inscripción:

- Tener 18 años o más.
- Tener conocimientos previos de programación o haber realizado el curso introductorio.
- Que existan plazas disponibles.

Además, queremos informar al interesado por qué no puede inscribirse, en lugar de mostrar simplemente un mensaje de rechazo.

1. Declaren las siguientes variables:

```javascript
let edad = 20;
let tieneConocimientosPrevios = false;
let realizoCursoIntroductorio = true;
let plazasDisponibles = 5;
```

2. Comprueben si la persona cumple con la edad mínima.
3. Comprueben si cumple con alguno de los requisitos de conocimientos.
4. Comprueben si existen plazas disponibles.
5. Utilicen if, else if, else y los operadores lógicos para mostrar el mensaje correspondiente.
   Mensajes posibles

- Inscripción rechazada: edad insuficiente
- Inscripción rechazada: requisitos de conocimientos no cumplidos
- Inscripción rechazada: no hay plazas disponibles
- Inscripción aprobada

Si existen varios motivos de rechazo, deberán mostrar solamente el primero, siguiendo el orden indicado.

| Edad | Conocimientos | Curso introductorio | Plazas | Resultado              |
| ---- | ------------- | ------------------- | ------ | ---------------------- |
| 20   | false         | true                | 5      | Aprobada               |
| 18   | true          | false               | 1      | Aprobada               |
| 16   | true          | true                | 5      | Edad insuficiente      |
| 25   | false         | false               | 5      | Falta de conocimientos |
| 30   | true          | true                | 0      | Sin plazas             |
| 16   | false         | false               | 0      | Edad insuficiente      |
| 25   | false         | false               | 0      | Falta de conocimientos |
