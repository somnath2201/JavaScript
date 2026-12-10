'use strict';
/*

const bookings = [];

const createBooking = function (flightNum, numPassengers = 1, price = 100) {
  const booking = {
    flightNum,
    numPassengers,
    price,
  };
  console.log(booking);
  bookings.push(booking);
};

createBooking('LH123');
createBooking('LH123', undefined, 23);

//How passing arguments work : value vs reference

const flight = 'LH234';
const somnath = {
  name: 'Somnath Mondal',
  passport: 24324353,
};
const checkIn = function (flightNum, passenger) {
  flightNum = 'AB123';
  passenger.name = 'Mr. ' + passenger.name;

  if (passenger.passport === 24324353) {
    alert('Checked Inn');
  } else {
    alert('Wrong passport');
}
};
checkIn(flight, somnath);
console.log(flight);
console.log(somnath);

const newPassport = function (person) {
  person.passport = Math.trunc(Math.random() * 10000000);
};

newPassport(somnath);
checkIn(flight, somnath);

//**** First class and hgiher order functions 

//Javascript treats functions as first class citizens
//That means functions are simply values
//Functions are just another type of objects.


const oneWord = function (str) {
  //callback function
  return str.replace(/ /g, '').toLowerCase();
};

const upperFirstWord = function (str) {
  //callback function
  const [first, ...others] = str.split(' ');
  return [first.toUpperCase(), ...others].join(' ');
};

const transformer = function (str, fn) {
  //transformer is a higher order function
  console.log('Original string:', str);
  console.log(`Transformed string:${fn(str)}`);
  
  console.log(`Transformed by: ${fn.name}`);
};

transformer('JavaScript is the best !', upperFirstWord);
transformer('JavaScript is the best !', oneWord);

const high5 = function () {
  console.log('🙋🏻‍♀️');
};

document.body.addEventListener('click', high5);

['somnath', 'tom', 'tommy', 'boby'].forEach(high5);


// Function returning another function

const greet = greeting => name => console.log(`${greeting} ${name}`);

greet('Hey')('Somnath');

const greet = function (greeting) {
  return function (name) {
    console.log(`${greeting} ${name}`);
  };
};

const greeterHey = greet('Hello');
greeterHey('Somnath'); //Works because of closure


//The call and apply methods

const airIndia = {
  airline: 'Air India',
  iatacode: 'AI',
  bookings: [],
  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.airline} flight ${this.iatacode}${flightNum}`,
    );
    this.bookings.push({ flight: `${this.iatacode}${flightNum}`, name });
  },
};
airIndia.book(239, 'Somnath');
airIndia.book(546, 'Tommy');

const euroWings = {
  airline: 'EuroWings',
  iatacode: 'EU',
  bookings: [],
};

const book = airIndia.book;

// book(23, 'Somnath'); //does not work as now this book is a normal function and in a normal function call , this keyword is undefined

book.call(euroWings, 23, 'Somnath'); //book.call is now referring to euroWinggs
console.log(euroWings);

book.call(airIndia, 32, 'Tom Holland');
console.log(airIndia);

const swissAir = {
  airline: 'Swiss Airlines',
  iatacode: 'SA',
  bookings: [],
};

book.call(swissAir, 45, 'Kevin Peterson');
console.log(swissAir);

//Apply methods : This works the same as call but does not take a list of arguments , instead take an array of arguments , not used anymore

const flightData = [232, 'George cooper'];
book.apply(swissAir, flightData);
console.log(swissAir);
//another method
book.call(swissAir, ...flightData);
console.log(swissAir);

//Bind method

const bookEw = book.bind(euroWings);
const airIn = book.bind(airIndia);
const swAir = book.bind(swissAir);
bookEw(23, 'Steven Williams');
airIn(244, 'Batman');

const bookEw23 = book.bind(euroWings, 23);
bookEw23('OGGGYY');

//With event listeners

airIndia.planes = 300;
airIndia.buyPlane = function () {
  console.log(this);
  this.planes++;
  console.log(this.planes);
};
// airIndia.buyPlane();

document
  .querySelector('.buy')
  .addEventListener('click', airIndia.buyPlane.bind(airIndia));

Partial applicationn

const addTax = (rate, value) => value + value * rate;
console.log(addTax(0.1, 200));

const addVAT = addTax.bind(null, 0.23);

console.log(addVAT(100));
console.log(addVAT(200));

One function returnning another function

const addTax = function (rate) {
  return function (value) {
    console.log(
      `The value added tax for amount ${value} is ${value + value * rate}`,
    );
  };
};

addTax(0.1)(200);

//

const addTax2 = rate => value =>
  console.log(
    `The value added tax for amount ${value} is ${value + value * rate}`,
  );

addTax2(0.2)(200);
*/

// Coding Challenge #1

/* 
Let's build a simple poll app!

A poll has a question, an array of options from which people can choose, and an array with the number of replies for each option. This data is stored in the starter object below.

Here are your tasks:

1. Create a method called 'registerNewAnswer' on the 'poll' object. The method does 2 things:
  1.1. Display a prompt window for the user to input the number of the selected option. The prompt should look like this:
        What is your favourite programming language?
        0: JavaScript
        1: Python
        2: Rust
        3: C++
        (Write option number)
  
  1.2. Based on the input number, update the answers array. For example, if the option is 3, increase the value AT POSITION 3 of the array by 1. Make sure to check if the input is a number and if the number makes sense (e.g answer 52 wouldn't make sense, right?)
2. Call this method whenever the user clicks the "Answer poll" button.
3. Create a method 'displayResults' which displays the poll results. The method takes a string as an input (called 'type'), which can be either 'string' or 'array'. If type is 'array', simply display the results array as it is, using console.log(). This should be the default option. If type is 'string', display a string like "Poll results are 13, 2, 4, 1". 
4. Run the 'displayResults' method at the end of each 'registerNewAnswer' method call.

HINT: Use many of the tools you learned about in this and the last section 😉

BONUS: Use the 'displayResults' method to display the 2 arrays in the test data. Use both the 'array' and the 'string' option. Do NOT put the arrays in the poll object! So what shoud the this keyword look like in this situation?

BONUS TEST DATA 1: [5, 2, 3]
BONUS TEST DATA 2: [1, 5, 3, 9, 6, 1]

GOOD LUCK 😀


const poll = {
  question: 'What is your favourite programming language?',
  options: ['0: JavaScript', '1: Python', '2: Rust', '3: C++'],
  // This generates [0, 0, 0, 0]. More in the next section 😃
  answers: new Array(4).fill(0),

  registerNewAnswer() {
    //Get answers
    const answer = Number(
      prompt(
        `${this.question} \n ${this.options.join('\n')}\n('Write option number)`,
      ),
    );

    // Register answer;
    typeof answer === 'number' &&
      answer < this.answers.length &&
      this.answers[answer]++;

    this.displayResults();
    this.displayResults('string');
  },

  displayResults(type = 'array') {
    if (type === 'array') {
      console.log(this.answers);
    } else if (type === 'string') {
      console.log(`Poll results are ${this.answers.join(', ')}`);
    }
  },
};

document
  .querySelector('.poll')
  .addEventListener('click', poll.registerNewAnswer.bind(poll));

// [5, 2, 3]
// BONUS TEST DATA 2: [1, 5, 3, 9, 6, 1]
poll.displayResults.call({ answers: [5, 2, 3] }, 'string');

//immediately invoked function expression (IIFE) : run once
(function runOnce() {
  console.log('This will never run once');
})();


//CLOSURES

const secureBooking = function () {
  let passengerCount = 0;
  
  return function () {
    passengerCount++;
    console.log(`${passengerCount} passengers`);
  };
};
const booker = secureBooking();
booker();
booker();
booker();

console.dir(booker);

//Example 1
let f;

const g = function () {
  const a = 23;
  f = function () {
    console.log(a * 2);
  };
};

const h = function () {
  const b = 777;
  f = function () {
    console.log(b * 2);
  };
};

g();
f();
console.dir(f);

//Re-assigned by h
h();
f();

console.dir(f);

//Example 2

const boardPassengers = function (n, wait) {
  const perGroup = n / 3;

  setTimeout(function () {
    console.log(`We are now boarding all ${n}`);
    console.log(`There are 3 groups with ${perGroup} passengers`);
  }, wait * 1000);
  
  console.log(`Will start boarding in ${wait} seconds`);
};

boardPassengers(180, 3);


*/
// Coding Challenge #2

/* 
This is more of a thinking challenge than a coding challenge 🤓

Take the IIFE below and at the end of the function, attach an event listener that changes the color of the selected h1 element ('header') to blue, each time the BODY element is clicked. Do NOT select the h1 element again!

And now explain to YOURSELF (or someone around you) WHY this worked! Take all the time you need. Think about WHEN exactly the callback function is executed, and what that means for the variables involved in this example.

GOOD LUCK 😀
*/

(function () {
  const header = document.querySelector('h1');
  header.style.color = 'red';

  document.querySelector('body').addEventListener('click', () => {
    header.style.color = 'blue';
  });
})();
