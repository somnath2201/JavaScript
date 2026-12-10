'use strict';

// Data needed for first part of the section
const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const openingHours = {
  [weekdays[3]]: {
    open: 12,
    close: 22,
  },
  [weekdays[4]]: {
    open: 11,
    close: 23,
  },
  [weekdays[5]]: {
    open: 0, // Open 24 hours
    close: 24,
  },
};

const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  order(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.starterMenu[mainIndex]];
  },

  orderDelivery({ starterIndex = 1, mainIndex = 0, time, address }) {
    // console.log(
    //   `Order recieved! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered at ${address} in ${time} `,
    // );
  },

  orderPasta(ing1, ing2, ing3) {
    console.log(
      `Here is your delicious pasta with ${ing1}, ${ing2} and ${ing3}`,
    );
  },

  orderPizza(mainIngredient, ...otherIngredient) {
    console.log(mainIngredient);
    console.log(otherIngredient);
  },

  openingHours, //ES6 enhances object literal
};

/* 
//property names
const properties = Object.keys(openingHours);
// console.log(properties);

let openStr = `We are open for ${properties.length} days:`;

for (const day of properties) {
  openStr += ` ${day},`;
}

// console.log(openStr);

//property values

const values = Object.values(openingHours);
console.log(values);

//Entire object
const entries = Object.entries(openingHours);
console.log(entries);

for (const [key, { open, close }] of entries) {
  console.log(`On ${key} we open at ${open} and close at ${close}`);
}


// console.log(restaurant?.openingHours?.monday?.open);
console.log(restaurant.order?.(0, 1) ?? 'METHOD DOES NOT EXIST');
console.log(restaurant.orderRisotto?.(0, 1) ?? 'METHOD DOES NOT EXIST');

//arrays

const users = [{ name: 'somnath', email: 'somnath11@gmail.com' }];
console.log(users[0]?.name ?? 'User not available');

const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

for (const day of days) {
  // console.log(day);
  const open = restaurant.openingHours[day]?.open ?? 'closed';
  console.log(`On ${day}, we open at ${open}`);
}


const arr = [1, 2, ...[3, 4]]; //spread because on right side of = operator
const [a, b, ...others] = [1, 2, 3, 4, 5]; //rest , on left of =
console.log(a, b, others);

const [pizza, , risotto, ...otherFood] = [
  ...restaurant.mainMenu,
  ...restaurant.starterMenu,
];
console.log(pizza, risotto, otherFood);

//objects
const { sat, ...weekdays } = restaurant.openingHours;
console.log(weekdays);

//Functions

const add = function (...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) sum += numbers[i];
  console.log(sum);
};
add(2, 3);
add(5, 6, 3, 5, 2);

restaurant.orderPizza('mushroom', 'onion', 'olives', 'spinach');


restaurant.orderDelivery({
  time: '22:30',
  address: 'dhanbad',
  mainIndex: 2,
  starterIndex: 2,
});

//Spread operator(...)  : The JavaScript spread operator (...) expands an iterable (like an array) into more elements.

//This allows us to quickly copy all or parts of an existing array into another array:

const arr = [7, 8, 9];
const newArr = [1, 2, ...arr];
console.log(newArr); //does not mutate the original array
console.log(...arr);
//Whenever we need the elements of an array individually ,we use spread operator.

const newMenu = [...restaurant.mainMenu, 'Gnocci'];
console.log(newMenu);
console.log(restaurant.mainMenu);

//copy array
const mainMenuCopy = [...restaurant.mainMenu];

//Join 2 arrays
const menu = [...restaurant.mainMenu, ...restaurant.starterMenu];
console.log(menu);

//Iterables : arrays. strings , maps , sets

const str = 'somnath';
const letters = [...str, '', 's'];
console.log(letters);
console.log(...str);

//Real world example

// const ingredients = [
//   prompt("let's make pasta! Ingredient 1?"),
//   prompt(' Ingredient 2?'),
//   prompt('Ingredient 3?'),
// ];
// console.log(ingredients);

// restaurant.orderPasta(...ingredients);

//Objects

const newRestaurant = { foundedIn: 1998, ...restaurant, founder: 'tom' };
console.log(newRestaurant);

//******  Object Destructuring *********** 
const { name, openingHours, categories } = restaurant;
console.log(name, openingHours, categories);

const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant;

console.log(restaurantName, hours, tags);

//Default values

const { menu = [], starterMenu: starters = [] } = restaurant;
console.log(menu, starters);

//Mutating variables
let a = 111;
let b = 999;

const obj = { a: 23, b: 4, c: 65 };

({ a, b } = obj);
console.log(a, b);

//nested objects

const {
  fri: { open: o, close: c },
} = openingHours;
console.log(o, c);



*********  Array destructuring ***********

Destructuring is an ES6 feature which is a way to unpack values from an array or an object into a separate variable.


const arr = [2, 3, 4];
const [a, b, c] = arr; //array destructuring;

console.log(a, b, c);

// let [main, , secondaray] = restaurant.categories;
// console.log(main, secondaray);

// const temp = main;
// main = secondaray;
// secondaray = temp;
// console.log(main, secondaray);

// [main, secondaray] = [secondaray, main];
// console.log(main, secondaray);

//Receive 2 return values from a function

const [starter, main] = restaurant.order(2, 0);
console.log(starter, main);

const nested = [2, 3, [5, 6]];

//nested destructuring
const [i, , [j, k]] = nested;
console.log(i, j, k);

//Default values

const [p = 1, q = 2, r = 4] = [8];
console.log(p, q, r);
--------------------------------------------------------
//Short circuiting :
//1) || OR operator : returns the first truthy value or returns the last value if no truthy values are there

restaurant.numGuest = 12;

const guests2 = restaurant.numGuest || 10;

console.log(guests2);

//2) && AND operator : returns the first falsy value or returns the last value if no falsy values are there

console.log(34 && null && 'hello');

//Logical assignment operator

const rest1 = {
  name: 'capri',
  numGuest: 0,
};

const rest2 = {
  name: 'capri',
  owner: 'Hivoe',
};

// rest1.numGuest = rest1.numGuest || 10;
// rest2.numGuest = rest2.numGuest || 10;
rest1.numGuest ??= 10;
rest2.numGuest ||= 10;

rest2.owner &&= '</ANONYMOUS>';
console.log(rest1, rest2);
------------------------------------------------------------------------
*/
/* 
We're building a football app (soccer for my American friends 😅)!

Suppose we get data from a web service about a certain game (below). In this challenge we're gonna work with the data. So here are your tasks:

1. Create one player array for each team (variables 'players1' and 'players2')
2. The first player in any player array is the goalkeeper and the others are field players. For Bayern Munich (team 1) create one variable ('gk') with the goalkeeper's name, and one array ('fieldPlayers') with all the remaining 10 field players
3. Create an array 'allPlayers' containing all players of both teams (22 players)
4. During the game, Bayern Munich (team 1) used 3 substitute players. So create a new array ('players1Final') containing all the original team1 players plus 'Thiago', 'Coutinho' and 'Perisic'
5. Based on the game.odds object, create one variable for each odd (called 'team1', 'draw' and 'team2')
6. Write a function ('printGoals') that receives an arbitrary number of player names (NOT an array) and prints each of them to the console, along with the number of goals that were scored in total (number of player names passed in)
7. The team with the lower odd is more likely to win. Print to the console which team is more likely to win, WITHOUT using an if/else statement or the ternary operator.

TEST DATA FOR 6: Use players 'Davies', 'Muller', 'Lewandowski' and 'Kimmich'. Then, call the function again with players from game.scored

GOOD LUCK 😀
*/

const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

// -----------------------------------------------------------------

/*  challenge 3
Let's continue with our football app! This time, we have a map with a log of the events that happened during the game. The values are the events themselves, and the keys are the minutes in which each event happened (a football game has 90 minutes plus some extra time).

1. Create an array 'events' of the different game events that happened (no duplicates)
2. After the game has finished, is was found that the yellow card from minute 64 was unfair. So remove this event from the game events log.
3. Print the following string to the console: "An event happened, on average, every 9 minutes" (keep in mind that a game has 90 minutes)
4. Loop over the events and log them to the console, marking whether it's in the first half or second half (after 45 min) of the game, like this:
      [FIRST HALF] 17: ⚽️ GOAL

GOOD LUCK 😀
const gameEvents = new Map([
  [17, '⚽️ GOAL'],
  [36, '🔁 Substitution'],
  [47, '⚽️ GOAL'],
  [61, '🔁 Substitution'],
  [64, '🔶 Yellow card'],
  [69, '🔴 Red card'],
  [70, '🔁 Substitution'],
  [72, '🔁 Substitution'],
  [76, '⚽️ GOAL'],
  [80, '⚽️ GOAL'],
  [92, '🔶 Yellow card'],
]);

//1.
console.log(gameEvents.values());

const events = [...new Set(gameEvents.values())];
console.log(events);

//2.
gameEvents.delete(64);
// console.log(gameEvents);

//3.
console.log(
  `An event happened, on average, every ${92 / gameEvents.size} minutes`,
);

//4.
for (const [time, event] of gameEvents) {
  console.log(
    `${time <= 45 ? 'FIRST HALF' : 'SECOND HALF'} ${time} : ${event}`,
  );
}

/*
//1.
const [players1, players2] = game.players;

//2.
const [gk, ...fieldPlayers] = players1;
console.log(gk, fieldPlayers);

//3.
const allPlayers = [...players1, ...players2];
console.log(allPlayers);

//4.
const players1Final = ['Thiago', 'Coutinho', 'Perisic', ...players1];
console.log(players1Final);

//5.
const { team1, x: draw, team2 } = game.odds;
console.log(team1, draw, team2);

//6.
const printGoals = function (...players) {
  let sum = 0;
  
  for (let i = 0; i <= players.length; i++) {
    sum = +i;
  }
  console.log('Total goals scored =', sum);
};
printGoals(...game.scored);
printGoals('Davies', 'Muller', 'Lewandowski', 'Katy perry', 'Kimmich');

//7.
team1 < team2 && console.log('Team 1 is more likely to win ');
team1 > team2 && console.log('Team 2 is more likely to win ');
*/

//******* FOR OF LOOP  */

const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];

// for (const item of menu) console.log(item);

//The for loop will loop over the entire array and in each iteration it will give us access to the current array element which we specify.

// for (const [i, el] of menu.entries()) {
//   console.log(`${i + 1}: ${el}`);
// }

// console.log(...menu.entries());

/* 
  Let's continue with our football betting app!
  
  1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")
  2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)
  3. Print the 3 odds to the console, but in a nice formatted way, exaclty like this:
  Odd of victory Bayern Munich: 1.33
  Odd of draw: 3.25
  Odd of victory Borrussia Dortmund: 6.5
  Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉
  
  BONUS: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
  {
    Gnarby: 1,
        Hummels: 1,
        Lewandowski: 2
      }
      
      GOOD LUCK 😀
      //1. goalscoreres names with goal no
      for (const [key, player] of Object.entries(game.scored)) {
        // console.log(`Goal ${Number(key) + 1}: ${player} `);
      }
      
      //2. calculate the average odd
      
      let sum = 0;
      const valueObj = Object.values(game.odds);
      
      for (const value of valueObj) {
        console.log(value);
        sum += value;
      }
      console.log(sum / valueObj.length);
      
      //3.
      
      for (const [team, odd] of Object.entries(game.odds)) {
        const teamStr = team === 'x' ? 'draw' : `victory ${game[team]}`;
        console.log(`Odd of ${teamStr}: ${odd}`);
      }
      
      //bonus
      console.log(game.scored);
      let scorers = {};
      for (const player of game.scored) {
        scorers[player] ? scorers[player]++ : (scorers[player] = 1);
      }
      
      console.log(scorers);
      
      
      // ******** SETS ************ ( collection of unique values)
      
      const ordersSet = new Set([1, 2, 3, 4, 1, 2, 3]);
      console.log(ordersSet);
      
      console.log(new Set('tommy'));
      console.log(new Set('tommy').size);
      console.log(new Set('tommy').has('t'));
      
      //exmaple
      const staff = ['waiter', 'chef', ' waiter', 'manager', 'chef', 'manager'];
      
      const staffUnique = [...new Set(staff)];
      console.log(staffUnique);
      /////////////////////////////////////////
      
      const italianFoods = new Set([
        'pasta',
        'gnocchi',
        'tomatoes',
        'olive oil',
        'garlic',
        'basil',
      ]);
      
      const mexicanFoods = new Set([
        'tortillas',
        'beans',
        'rice',
        'tomatoes',
        'avocado',
        'garlic',
      ]);
      
      const commonFoods = italianFoods.intersection(mexicanFoods);
      console.log('intersection', commonFoods);
      
      const italianAndMexicanFusion = italianFoods.union(mexicanFoods);
      console.log('Union', italianAndMexicanFusion);
      
      // ************** Maps ****************** (Data structure used to map values to keys)
      
      const rest = new Map();
      
      rest.set('name', 'classico italiano');
      rest.set(1, 'kochi, India');
      rest.set(1, 'goa, India');
      
      console.log(rest);
      
      const arr = [1, 2];
      rest
      .set(['waiter', 'chef', ' waiter', 'manager'])
      .set('open', 11)
      .set('close', 23)
      .set(true, 'We are open')
      .set(false, 'we are closed');
      rest.set(arr, 'test');
      console.log(rest);
      console.log(rest.get(arr));
      
      console.log(rest.get(true));
      
      const time = 1;
      console.log(rest.get(time > rest.get('open') && time < rest.get('close')));
      
      rest.set(document.querySelector('h1'), 'heading');
      
      // 2nd way to create maps
      
      const question = new Map([
        ['question', 'What is the best programming language in the world'],
        [1, 'C'],
        [2, 'Java'],
        [3, 'javascript'],
        ['correct', 3],
        [true, 'Correct🎉'],
        [false, 'Try again !'],
      ]);
      
      console.log(question);
      
      //convert object to maps
      
      console.log(Object.entries(openingHours));
      const hoursMap = new Map(Object.entries(openingHours));
      console.log(hoursMap);
      
      //quiz app
      
      
      console.log(question.get('question'));
      
      for (const [key, value] of question) {
        if (typeof key === 'number') {
          console.log(`Answer ${key} : ${value}`);
        }
      }
      
      const answer = 3;
      
      console.log(question.get(question.get('correct') === answer));
      
      //convert map to array
      
      console.log([...question]);
      

// *********** Working with strings ****************
// console.log('Rider', 'Sunita', 'is out with', 3, 'orders');
// console.count('Order bell');
// console.count('Order bell');

// console.count('Order bell');

//********** Working with strings **************** 

const airline = 'TAP AIR INDIA';
const plane = 'A123';

console.log(plane[0]);

console.log('Jonas');
console.log(typeof 'Somnath');
console.log(typeof new String('Somnath'));

console.log('a very nice evening'.split(' '));

const [firstName, lastName] = 'Somnath Mondal'.split(' ');
console.log(firstName, lastName);

const newName = ['Mr.', firstName, lastName.toUpperCase()].join(' ');

console.log(newName);

//split and join methods are very important

const capitalizeName = function (name) {
  const names = name.split(' ');
  const namesUpper = [];

  for (const n of names) {
    namesUpper.push(n[0].toUpperCase() + n.slice(1));
  }
  console.log(namesUpper.join(' '));
};

capitalizeName('jessica and smith davies');
capitalizeName('somnath Mondal');

const message = 'Go to gate 23';
console.log(message.padStart(25, '+').padEnd(35, '+'));
const maskCreditCard = function (number) {
  const str = number + '';
  console.log(typeof str);
  const last = str.slice(-4);
  return last.padStart(str.length, '*');
};
console.log(maskCreditCard(122324324));

//repeat method

const message2 = 'Bad weather... All departures delayed';

console.log(message2.repeat(4));

const planeseInLine = function (n) {
  console.log(`There are ${n} planes in line ${'🛫'.repeat(n)} `);
};

planeseInLine(4);
planeseInLine(6);

*/
/* 
// Coding Challenge #4


Write a program that receives a list of variable names written in underscore_case and convert them to camelCase.

The input will come from a textarea inserted into the DOM (see code below), and conversion will happen when the button is pressed.

THIS TEST DATA (pasted to textarea)
underscore_case
 first_name
Some_Variable 
  calculate_AGE
delayed_departure

SHOULD PRODUCE THIS OUTPUT (5 separate console.log outputs)
underscoreCase      ✅
firstName           ✅✅
someVariable        ✅✅✅
calculateAge        ✅✅✅✅
delayedDeparture    ✅✅✅✅✅

HINT 1: Remember which character defines a new line in the textarea 😉
HINT 2: The solution only needs to work for a variable made out of 2 words, like a_b
HINT 3: Start without worrying about the ✅. Tackle that only after you have the variable name conversion working 😉
HINT 4: This challenge is difficult on purpose, so start watching the solution in case you're stuck. Then pause and continue!

Afterwards, test with your own test data!

GOOD LUCK 😀

document.body.append(document.createElement('textArea'));
document.body.append(document.createElement('button'));

document.querySelector('button').addEventListener('click', function () {
  const text = document.querySelector('textArea').value;
  // console.log(text);
  const rows = text.split('\n');
  // console.log(rows);

  for (const [i, row] of rows.entries()) {
    // console.log(row);
    const [first, second] = row.toLowerCase().trim().split('_');
    // console.log(first, second);

    const output = `${first}${second.replace(second[0], second[0].toUpperCase())}`;
    console.log(`${output.padEnd(20)}${'🔰'.repeat(i + 1)}`);
  }
});
*/

const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';
// 🔴 Delayed Departure from FAO to TXL (11h25)
//              Arrival from BRU to FAO (11h45)
//   🔴 Delayed Arrival from HEL to FAO (12h05)
//            Departure from FAO to LIS (12h30)

// console.log(flights.split('+'));

const getCode = str => str.slice(0, 3).toUpperCase();

for (const flight of flights.split('+')) {
  const [type, from, to, time] = flight.split(';');
  const output =
    `${type.startsWith('_Delayed') ? '🛑' : ''}${type.replaceAll('_', ' ')} ${getCode(from)} to ${getCode(to)} ${time.replace(':', 'h')}`.padStart(
      40,
    );
  console.log(output);
}
