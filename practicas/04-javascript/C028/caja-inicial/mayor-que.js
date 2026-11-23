// const dinero = 5000;
// const precio = 3500;

// console.log(dinero > precio); // mayor que
// console.log(dinero < precio); // menor que

// ---

// const stock = 12;
// let pedido = 8;

// console.log(stock > pedido); // mayor que true
// console.log(stock < pedido); // menor que false

// pedido = 15;
// console.log(stock > pedido); // mayor que false
// console.log(stock < pedido); // menor que true

// pedido = 12;
// console.log(stock > pedido); // mayor que false
// console.log(stock < pedido); // menor que false

// ---

// const stock = 5;
// const pedido = 5;

// console.log(stock > pedido); // mayor que false
// console.log(stock < pedido); // menor que false

// console.log(stock >= pedido); // mayor o igual que true
// console.log(stock <= pedido); // menor o igual que true

// ---

const stock = 8;
let pedido = 5;

console.log("Stock suficiente:", stock >= pedido);

pedido = 8;
console.log("Stock suficiente:", stock >= pedido);

pedido = 12;
console.log("Stock suficiente:", stock >= pedido);

console.log("Stock insuficiente:", stock <= pedido);