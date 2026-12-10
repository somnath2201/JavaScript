'use strict';
//strict modes makes it easier for developers to avoid accidental errors.
//it forbids us to use certain things and it creates visible errors in developer consile where otherwise JS would just execute it normally.
/*
let hasDriversLicence = false;
const passTest = true;

if (passTest) hasDriversLicence = true;
if (hasDriversLicence) console.log('I can drive');

const interface = 'hello';

//Functions > a piece of code that performs a particular task.

function logger() {
  console.log('My name is somnath');
  console.log('My name is somnath');
  console.log('My name is somnath');
  console.log('My name is somnath');
}

logger(); //invoking / calling / running the function

//ex 2

function addNum(num1, num2) {
  const result = (num1 + num2) / 2;
  return result;
}

const result = addNum(4, 5);
console.log(result);

//ex3

function fruitProcessor(apples, oranges) {
  //parameters
  const juicee = `juice with ${apples} apples and ${oranges} oranges`;
  return juicee;
}

console.log(fruitProcessor(2, 4)); //arguments

const appleOrangeJuice = fruitProcessor(3, 6);
console.log(appleOrangeJuice);


//ex4

//function declaration
function calcAge1(birthYear) {
  //parameter is the placeholder in the function
  return 2026 - birthYear;
}

console.log(calcAge1(2000)); //calling/invoking the function

//fn expression

const calcAge2 = function (birthYear) {
  return 2026 - birthYear;
};
console.log(calcAge2(2000)); //calling/invoking the function

//Arrow function ( EX6)

const calcAge3 = (birthYear) => 2026 - birthYear;

console.log(calcAge3(2000));

const yearsUntilRetirement = (birthYear, firstName) => {
  const age = 2026 - birthYear;
  const retirement = 65 - age;
  
  return `${firstName} retires in ${retirement} years`;
};

console.log(yearsUntilRetirement(2000, 'Somnath'));

//Function calling another function

function cutFruitPieces(fruit) {
  return fruit * 4;
}

function fruitProcessor(apples, oranges) {
  const applePieces = cutFruitPieces(apples);
  const orangePieces = cutFruitPieces(oranges);
  
  //parameters
  const juice = `Juice with ${applePieces} pieces of apples and ${orangePieces} pieces of oranges.`;
  return juice;
}

console.log(fruitProcessor(2, 3));

const calcAge = function (birthYear) {
  return 2026 - birthYear;
};

const yearsUntilRetirement = function (birthYear, firstName) {
  const age = calcAge(birthYear);
  const retirement = 65 - age;
  
  if (retirement > 0) {
    return retirement;
  } else {
    return -1;
}
};

console.log(yearsUntilRetirement(2000, 'Somnath'));
console.log(yearsUntilRetirement(1900, 'Somnath'));

//Arrays ( data structure) > it is a collection of data

const friends = ['ram', 'shyam', 'bheem'];

console.log(friends);
console.log(typeof friends);

const newArray = new Array(12, 34, 45, 'tom');
console.log(newArray);

console.log(friends[friends.length - 1]);

friends[2] = 'jay'; //changing the element 2
console.log(friends);

let array1 = [1, 2, 3];
array1[0] = [[4, 5, 6, 7], 8, 9];

// console.log(array1.flat(Infinity));
const friends = ['ram', 'shyam', 'bheem'];

const somnath = ['boy', 2026 - 2000, friends];
console.log(somnath);

const calcAge = function (birthYear) {
  let age = [];
  for (let i = 0; i < birthYear.length; i++) {
    age.push(2026 - birthYear[i]);
  }
  return age;
};

const years = [1990, 1995, 2000, 2005, 2010];

console.log(calcAge(years));

//array method
const friends = ['ram', 'shyam', 'bheem'];

const push1 = friends.push('airavat');
console.log(push1);
console.log(friends);
const pop1 = friends.pop();
console.log(friends, pop1);

friends.unshift('lord_hanuman');
console.log(friends);

friends.shift();
console.log(friends);

const friends = ['ram', 'shyam', 'bheem'];
console.log(friends.indexOf('ram'));

console.log(friends.includes('gds'));


//objects

const somnath = {
  //object literal syntax , used for key value pairs
  firstName: 'Somnath', //order doesnt matter
  lastName: 'Mondal',
  age: 26,
};
console.log(somnath);
console.log(somnath['age']);

const nameKey = 'Name';
console.log(somnath['first' + nameKey]); //any expression

//when we have to compute property name use bracket notation, otherwise dot notation

const interstedIn = prompt(
  'What do you want to know about Somnath? Choose between firstname , lastname and age. ',
);
console.log(somnath[interstedIn]);

const somnath = {
  //object literal syntax , used for key value pairs
  firstName: 'Somnath', //order doesnt matter
  lastName: 'Mondal',
  age: 26,
  gender: 'male',
};
const interstedIn = prompt(
  'What do you want to know about Somnath? Choose between firstname , lastname and age. ',
);

if (somnath[interstedIn]) {
  console.log(somnath[interstedIn]);
} else {
  console.log('Value does not exist');
}

somnath.location = 'India';
somnath.games = 'GTA';
console.log(somnath);

//challenge
console.log(
  `${somnath.firstName} is a ${somnath.gender} and is ${somnath.age} years old`,
);

//object methods
//any function that is attached to an object is called a method.

const somnath = {
  //object literal syntax , used for key value pairs
  firstName: 'Somnath', //order doesnt matter
  lastName: 'Mondal',
  gender: 'male',
  profession: 'student',
  birthYear: 2000,
  hasDriversLicence: false,
  
  // calcAge: function () {
    //   console.log(this);
    //   return 2026 - this.birthYear;
    // },
    calcAge: function () {
      this.age = 2026 - this.birthYear;
      return this.age;
    },
    
    getSummary: function () {
      return `${this.firstName} is a ${this.calcAge()} years old ${this.profession} and he ${this.hasDriversLicence ? 'has' : 'does not have'} a driver's licence.`;
    },
  };
  
  console.log(somnath.calcAge());
  
  console.log(somnath.age);
  console.log(somnath.age);
  console.log(somnath.age);
  
  console.log(somnath.getSummary());
  // console.log(this); //global scope i.e. why window object
  
  //for loop
  
  for (let i = 0; i < 5; i++) {
    console.log(`Lifting weights ${i}`);
  }
  for (let i = 5; i >= 0; i--) {
    console.log(`Lifting weights ${i}`);
  }


const somnath = [
  'Somnath',
  'Mondal',
  2026 - 2000,
  'student',
  ['tom', 'jerry', 'ben'],
  true,
];

const types = [];
for (let i = 0; i < somnath.length; i++) {
  // console.log(somnath[i], types.push(typeof somnath[i]));
  types[i] = typeof somnath[i];
}

console.log(types);


//example of calculation of ages using loops and pushing it into empty array

const years = [2000, 2005, 2010];
const age = [];

for (let i = 0; i < years.length; i++) {
  age.push(2026 - years[i]);
}

console.log(age);

const names = 'somnath';
 

//

//continue and break

const somnath = [
  'Somnath',
  'Mondal',
  2026 - 2000,
  'student',
  ['tom', 'jerry', 'ben'],
  true,
];
console.log('---ONLY STRINGS---');

for (let i = 0; i < somnath.length; i++) {
  if (typeof somnath[i] !== 'string') continue;
  console.log(somnath[i], typeof somnath[i]);
}

console.log('---break after first number---');
for (let i = 0; i < somnath.length; i++) {
  if (typeof somnath[i] === 'number') break;
  console.log(somnath[i], typeof somnath[i]);
}


//looping backwards

const somnath = [
  'Somnath',
  'Mondal',
  2026 - 2000,
  'student',
  ['tom', 'jerry', 'ben'],
  true,
];

for (let i = somnath.length - 1; i >= 0; i--) {
  console.log(i, somnath[i]);
}

for (let i = 1; i < 5; i++) {
  console.log(`Set number ${i}🙆🏻`);
  for (let j = 1; j <= 3; j++) {
    console.log(`Rep no ${j}🙆🏻‍♂️`);
  }
}

//WHILE LOOP
let i = 1;
while (i <= 5) {
  console.log(`Exercise number ${i}`);
  i++;
}

let dice = Math.trunc(Math.random() * 6 + 1);

while (dice !== 6) {
  console.log(`You rolled a ${dice}`);
  dice = Math.trunc(Math.random() * 6 + 1);
  if (dice === 6) console.log(`You got a 6. Loop is about to end`);
}


// use while loop when you dont know how many loop iterations will the loop have
// 
*/
