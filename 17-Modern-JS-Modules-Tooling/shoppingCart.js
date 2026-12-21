//Exporting module
console.log('**Exporting module**');
/*
//Blocking code
console.log('Start fetching code');
// await fetch(`https://jsonplaceholder.typicode.com/users`);
console.log('Finish fetching');
const shippingCost = 10; //scoped in this module only


export const addToCart = function (product, quantity) {
  cart.push({ product, quantity });
  console.log(`${quantity} ${product} added to cart.`);
};

const totalPrice = 234;
const totalQuantity = 23;

export { totalPrice, totalQuantity as qt };

*/
const cart = [];
export default function (product, quantity) {
  cart.push({ product, quantity });
  console.log(`${quantity} ${product} added to cart.`);
}
