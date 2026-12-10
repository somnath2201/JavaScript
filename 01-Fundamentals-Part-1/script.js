/*console.log('Somnath');
console.log(12 + 23);

let firstName = 'Somnath';
console.log(firstName);

let person = 'tommy';
let PI = 3.1415;

let myFirstJob = 'It support specialist';

//primitive data types : Number,Strings, null, undefined , boolean, bigInt, Symbol.

console.log(0.1 + 0.2 === 0.3);
console.log(10 + 20 + '30'); //'3030'
console.log('10' + 20 + 30); // '102030

console.log(age);
var age = 30;
console.log(age);

let age = 23;
let age = 35;
const age = 25;

age = 26; // ❌ TypeError
const age = 27; // ❌ SyntaxError

for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
let javascriptIsFun = true;
console.log(javascriptIsFun);
console.log(typeof javascriptIsFun);

javascriptIsFun = 'YES!'; //value change
console.log(typeof javascriptIsFun);

console.log(typeof null);

let js = 'amazing'; //value
console.log(12 + 23 + 43); //value

//we use camelCase for naming variable names

let firstName = 'Somnath';
let lastName = 'Mondal';
console.log(firstName);

// let user = null;
// console.log(null.name); //type error

let somnath$Name = 'Somnath';

let javaScriptIsFun = true;
console.log(javaScriptIsFun);

console.log(typeof javaScriptIsFun);

javaScriptIsFun = 'YES'; //dynamic typing
console.log(javaScriptIsFun);
console.log(typeof javaScriptIsFun);

let year;
console.log(typeof year);

year = 1000;
console.log(year);
let age = 40;
age = 34; //reassigning  / mutating the age variable

const birthYear = 2000;
// birthYear = 1000; //typeerror
//cannot decalare empty const variable
//const should always be initialized.

var job = 'programmer';
job = 'teacher'; //avoid

//Basic operators

const now = 2026;
const ageSomnath = now - 2000;
const ageTom = now - 2004;
console.log(ageSomnath, ageTom);
console.log(ageSomnath * 2, ageTom * 4, 2 ** 3);

const firstName = 'Somnath';
const lastName = 'Mondal';
console.log(firstName + ' ' + lastName);
console.log(`${firstName} ${lastName}`); //template string

//Assignment operators
let x = 10 + 5;
console.log(x);

x += 10;
console.log(x);

//comparision operators
console.log(ageSomnath > ageTom);

const isFullAge = ageSomnath > ageTom;

let x, y;
x = y = 25 - 10 - 5;
console.log(x, y);

const firstName = 'Somnath';
const job = 'student';
const birthYear = 2000;
const year = 2026;

const somnath = `I am ${firstName}, a ${year - birthYear} year old ${job} `;
console.log(somnath);

//If-else statement
const age = 12;
const isOldEnough = age >= 18;

if (isOldEnough) {
  console.log(`Somnath is old enough to drive :) `);
} else {
  const yearsLeft = 18 - age;
  console.log(
    `Somnath is too young to drive, wait another ${yearsLeft} years :(`,
  );
}

const birthYear = 2000;
let century;
if (birthYear <= 2000) {
  century = 20;
} else {
  century = 21;
}

console.log(century);
// Type conversion

const inputYear = '1991';
console.log(inputYear, typeof inputYear);
console.log(Number(inputYear), typeof inputYear);

console.log(Number('Somnath'));

console.log(typeof String(112));

// Type coercion
console.log("I'm" + ' ' + 23 + ' ' + 'years old ');

//falsy values : false,0,null,undefined,'',NaN

console.log(Boolean(0));
console.log(Boolean(' '));
console.log(Boolean({}));

const money = 10;
if (money) {
  console.log("Don't spend it all:");
} else {
  console.log('You should get a job');
}

const age = 18;
if (age === 18) console.log('you just became an adult :D');

console.log(0 === undefined);
console.log(0 === null);

const favourite = Number(prompt('What is your fav number'));
// console.log(favourite);
if (favourite === 23) {
  console.log('23 is an amazing number');
}

//Boolean logic > uses true or false
const hasdriverLicence = true;
const hasGoodVision = false;

console.log(hasGoodVision || hasdriverLicence);
//switch statement

const day = 'wednesday';

switch (day) {
  case 'monday':
    console.log('today is monday');
    break;
    case 'tuesday':
      case 'wednesday':
        console.log('today is tuesday');
        break;
        case 'saturday':
          console.log('today is saturday');
          break;
          default:
            console.log('Unknown day ');
          }
          
          //conditional (ternary operator)
          
          const age = 23;
          
          age >= 23
          ? console.log('eligible for driving')
          : console.log('ineligible for driving');
          
         


           //finding the largest numbers among 3 num . eg. 2,3,4
          
          let a = 1222,
          b = 334,
          c = 4;
          
          // let result = a > b ? (a > c ? a : c) : b > c ? b : c;
          // console.log(result);
          
          console.log(Math.max(a, b, c));
          */
//EcmaScript( ES2015 ) is backward compatible and it is yearly updated every year. Brendan Eich made it in just 10 days.
