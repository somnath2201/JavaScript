// import * as ShoppingCart from './shoppingCart.js'; // import { addToCart, totalPrice as price, qt } from './shoppingCart.js';
/* 
console.log('**Importing module**');
import cloneDeep from 'lodash-es';
import add from './shoppingCart.js';

add('pizza', 2);
add('pizza', 2);
add('pizza', 2);


//2 types of export , default export and named export, names export is put in curly braces while default export isn't.

import add, { addToCart, totalPrice as price, qt } from './shoppingCart.js';

// console.log(ShoppingCart);
//Importing module
// console.log('Importing module');
// addToCart('bread', 3);
// // console.log(totalPrice, totalQuantity);
// console.log(price, qt);

// console.log();

addToCart('bread', 13);
console.log(price);

add('milk', 12);
addToCart('juice', 14);
console.log(qt);

//From ES2022 we can use await outside of an async function > only in module , not in normal script, this is called top level await

// const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);

// const data = await res.json();

// console.log(data);
// console.log('Something');

const getLastPost = async function () {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
  const data = await res.json();
  console.log(data);

  return { title: data.at(-1).title, text: data.at(-1).body };
};

// const lastPost = getLastPost();
// console.log(lastPost);

// lastPost.then(last => console.log(last));

const lastPost2 = await getLastPost();
console.log(lastPost2);

/

//Export
export.addToCart = function (product, quantity) {
  cart.push({ product, quantity });
  console.log(`${quantity} ${product} ordered from supplier.`);
  };
  
  const state = {
    cart: [
      { product: 'bread', quantity: 5 },
      { product: 'pizza', quantity: 2 },
    ],
    user: { loggedIn: true },
  };
  
  const stateClone = Object.assign({}, state);
  
  const stateDeepClone = cloneDeep(state);
  state.user.loggedIn = false;
  console.log(stateClone);
  
  console.log(stateDeepClone);
  
  if (module.hot) {
    module.hot.accept();
  }
  
const cart = [
  { item: 'matchstick', price: 1 },
  { item: 'bread', price: 15 },
  { item: 'candy', price: 20 },
  { item: 'chocolate', price: 10 },
];

console.log(cart.find(el => el.price > 10));

Promise.resolve('This is resolved').then(res => console.log(res));
import 'regenerator-runtime/runtime.js';
*/
