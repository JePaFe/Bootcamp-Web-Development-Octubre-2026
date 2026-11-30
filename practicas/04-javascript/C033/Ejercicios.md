# Ejercicios

## E01

Una tienda de informática necesita representar la información de un producto mediante un objeto JavaScript.

Declaren un objeto llamado producto que contenga la siguiente información:

| Propiedad  | Valor       | Tipo de dato |
| ---------- | ----------- | ------------ |
| nombre     | Monitor     | String       |
| marca      | Samsung     | String       |
| precio     | 150000      | Number       |
| stock      | 8           | Number       |
| disponible | true        | Boolean      |
| categoria  | Informática | String       |

Muestren el objeto completo por consola.

Además, declaren un objeto vacío llamado configuracion y muéstrenlo.

## E02

Una aplicación web necesita mostrar la información del perfil de un usuario registrado.

| Propiedad | Valor             |
| --------- | ----------------- |
| nombre    | Laura             |
| apellido  | García            |
| edad      | 28                |
| email     | laura@example.com |
| ciudad    | Madrid            |
| activo    | true              |

1. Declaren un objeto llamado usuario con las propiedades indicadas.
2. Muestren el nombre completo utilizando concatenacion y la notación de punto.
3. Muestren la edad y el correo electrónico.
4. Muestren la ciudad utilizando la notación de corchetes.
5. Declaren una constante llamada campo con el valor "activo" y utilícenla para consultar esa propiedad.
6. Intenten acceder a una propiedad llamada telefono, que no existe en el objeto.

## E03

Una tienda necesita actualizar la información de un producto después de recibir mercancía y realizar algunas ventas.

```javascript
const producto = {
  codigo: "P001",
  nombre: "Auriculares",
  precio: 40000,
  stock: 5,
};
```

1. Muestren el objeto original.
2. Aumenten el stock en 10 unidades.
3. Simulen una venta de 3 unidades, descontándolas del stock.
4. Aumenten el precio un 10 %, utilizando el precio actual para calcularlo.
5. Agreguen una propiedad categoria con el valor "Audio".
6. Agreguen una propiedad disponible cuyo valor sea el resultado de comprobar si el stock es mayor que cero.
7. Declaren una constante campo con el valor "marca" y utilícenla para agregar la propiedad con el valor "Sony".
8. Muestren el objeto actualizado.

## E04

Una empresa de servicios necesita calcular presupuestos para sus clientes, aplicando descuentos según el importe contratado.

```javascript
const presupuesto1 = {
  cliente: "Laura",
  servicio: "Diseño web",
  precioHora: 15000,
  horas: 10,
};

const presupuesto2 = {
  cliente: "Carlos",
  servicio: "Mantenimiento web",
  precioHora: 10000,
  horas: 5,
};
```

| Subtotal                               | Descuento |
| -------------------------------------- | --------- |
| Menor que $100.000                     | 0 %       |
| Desde $100.000 hasta menos de $200.000 | 10 %      |
| Desde $200.000                         | 15 %      |

1. Declaren una función calcularSubtotal(presupuesto) que devuelva el precio por hora multiplicado por la cantidad de horas.
2. Declaren una función calcularDescuento(subtotal) que devuelva el importe del descuento correspondiente.
3. Declaren una función mostrarPresupuesto(presupuesto) que reutilice las dos funciones anteriores y muestre los datos del cliente, servicio, subtotal, descuento y total final.
4. Invoquen mostrarPresupuesto() con ambos objetos.

## E05

Necesitamos representar una cuenta bancaria mediante un objeto que almacene sus datos y permita realizar operaciones sobre su saldo.

```javascript
const cuenta = {
  titular: "Carlos",
  numero: "001234",
  saldo: 50000,
};
```

Agreguen tres métodos al objeto cuenta.

Método 1 — consultarSaldo()

    - Muestra el nombre del titular y su saldo actual.

Método 2 — depositar(importe)

    - Comprueba que el importe sea mayor que cero.
    - Si es válido, aumenta el saldo.
    - Muestra el resultado de la operación.

Método 3 — retirar(importe)

    - Comprueba que el importe sea mayor que cero.
    - Comprueba que exista saldo suficiente.
    - Si ambas condiciones se cumplen, descuenta el importe.
    - Muestra el resultado de la operación.

Utilicen this para acceder y modificar las propiedades del objeto.
