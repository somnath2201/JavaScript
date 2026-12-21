'use strict';
const budget = Object.freeze([
  { value: 250, description: 'Sold old TV 📺', user: 'jonas' },
  { value: -45, description: 'Groceries 🥑', user: 'jonas' },
  { value: 3500, description: 'Monthly salary 👩‍💻', user: 'jonas' },
  { value: 300, description: 'Freelancing 👩‍💻', user: 'jonas' },
  { value: -1100, description: 'New iPhone 📱', user: 'jonas' },
  { value: -20, description: 'Candy 🍭', user: 'matilda' },
  { value: -125, description: 'Toys 🚂', user: 'matilda' },
  { value: -1800, description: 'New Laptop 💻', user: 'jonas' },
]);

const spendingLimits = Object.freeze({
  //only top level freeze
  //no new entry allowed
  jonas: 1500,
  matilda: 100,
});
// spendingLimits.jay = 200;
// budget[0].value = 234242;

const getLimit = (limits, user) => limits?.[user] ?? 0;

//Pure function
const addExpense = function (
  state,
  limits,
  value,
  description,
  user = 'jonas',
) {
  const cleanUser = user.toLowerCase();

  // const limit = spendingLimits[user] ? spendingLimits[user] : 0;
  return value <= getLimit(limits, cleanUser)
    ? [...state, { value: -value, description, user: cleanUser }]
    : state;
};
const newBudget1 = addExpense(budget, spendingLimits, 100000, 'Pizza 🍕');
console.log(newBudget1);
const newBudget2 = addExpense(
  newBudget1,
  spendingLimits,
  100,
  'Going to movies 🍿',
  'Matilda',
);

const newBudget3 = addExpense(newBudget2, spendingLimits, 200, 'Stuff', 'Jay');
console.log(budget);

const checkExpenses = (state, limits) =>
  state.map(entry => {
    return entry.value < -getLimit(limits, entry.user)
      ? { ...entry, flag: 'limit' }
      : entry;
  });

const finalBudget = checkExpenses(newBudget3, spendingLimits);
console.log(finalBudget);

console.log(budget);

const logbigExpenses = function (state, bigLimit) {
  const bigExpenses = state
    .filter(entry => entry.value <= -bigLimit)

    .map(entry => entry.description.slice(-2))
    .join('/');
  // .reduce((str, cur) => `${str} / ${cur.description.slice(-2)}`, '');
  console.log(bigExpenses);
};

logbigExpenses(finalBudget, 500);

//practice of curried function : it is technique in functional programming that instead of taking multiple arguments in a function we take multipe functions which takes a single argument every time

const curriedFunction = a => b => a + b;

console.log(curriedFunction(2)(3));
//usecase : reusability > we can lock in the 1st argument to create  a specialized function and reuse it later

const applyTax = tax => price => price + price * tax;

const addGST = applyTax(0.18);

console.log(addGST(200));
console.log(addGST(500)); //total price after tax
