'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////

// *** DISPLAYING MOVEMENTS *** //

const displayMovements = function (movements) {
  containerMovements.innerHTML = '';
  movements.forEach((mov, i) => {
    const type = mov > 0 ? 'deposit' : 'withdrawal';

    const html = `<div class="movements__row">
          <div class="movements__type movements__type--${type}">
            ${i + 1} ${type}
          </div>
          <div class="movements__value">${mov}</div>
        </div>`;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};
displayMovements(account1.movements);

// *** CREATING USERNAMES *** //

const createUsernames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(acc => acc[0])
      .join('');
  });
};
createUsernames(accounts);

// *** CALCULATING BALANCE *** //

const calcDisplayBalance = function (movements) {
  const balance = movements.reduce((acc, mov) => acc + mov, 0);
  labelBalance.textContent = ` ₹${balance}`;
};
calcDisplayBalance(account1.movements);

/////////////////////////////////////////////////
// LECTURES

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
//find maximum value using reduce

const maximumVal = movements.reduce(
  (acc, curr) => (acc > curr ? acc : curr),
  movements[0],
);

console.log(maximumVal);

/* 

const deposits = movements.filter(mov => mov > 0);
console.log(deposits);

const withdrawals = movements.filter(mov => mov < 0);
console.log(withdrawals);

const balance = movements.reduce((acc, curr, i, arr) => {
  console.log(`Iteration:${i} - Result:${acc}`);
  return acc + curr;
});
console.log(balance);

const arr = ['a', 'b', 'c', 'd', 'e'];

//Slice > doesnt mutate
console.log(arr.slice(2));
console.log(arr.slice(1, -2));
console.log([...arr]);

Splice > mutates the original array

console.log(arr.splice(1, 2)); //removes last element
console.log(arr);

reverse method

const revArr = arr.reverse(); //modifies original array
console.log(revArr);
console.log(arr);

let arr2 = ['f', 'g', 'h', 'i', 'j'];
const concatenatedArr = arr.concat(arr2);
console.log(concatenatedArr);

//join method

const joinedArr = arr.join('-');
console.log(joinedArr);

//the at method

const arr1 = [12, 44, 23];
console.log(arr1.at(0));

console.log(arr1.slice(-1)[0]); //finding last element
console.log(arr1[arr1.length - 1]); //finding last element
console.log(arr1.at(-1));

//forEach method >> looping over array


//using previosly studied for of loop
for (const mov of movements) {
  if (mov > 0) {
    console.log(`You deposited ${mov}`);
    } else {
      console.log(`You withdrew ${Math.abs(mov)}`);
  }
  }
  const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
  
  //forEach method example
  movements.forEach((mov, i) => {
    if (mov > 0) {
      console.log(` ${i + 1} You deposited ${mov}`);
    } else {
      console.log(` ${i + 1} You withdrew ${Math.abs(mov)}`);
  }
});

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

currencies.forEach(function (value, key, map) {
  console.log(`${key} ${value}`);
});

//Set

const currenciesUnique = new Set(['USD', 'INR', 'GBP', 'USD', 'INR']);

console.log(currenciesUnique);
currenciesUnique.forEach(function (value, _, map) {
  console.log(`${value} ${value}`);
});


// Coding Challenge #1


Julia and Kate are doing a study on dogs. So each of them asked 5 dog owners about their dog's age, and stored the data into an array (one array for each). For now, they are just interested in knowing whether a dog is an adult or a puppy. A dog is an adult if it is at least 3 years old, and it's a puppy if it's less than 3 years old.

Create a function 'checkDogs', which accepts 2 arrays of dog's ages ('dogsJulia' and 'dogsKate'), and does the following things:

1. Julia found out that the owners of the FIRST and the LAST TWO dogs actually have cats, not dogs! So create a shallow copy of Julia's array, and remove the cat ages from that copied array (because it's a bad practice to mutate function parameters)
2. Create an array with both Julia's (corrected) and Kate's data
3. For each remaining dog, log to the console whether it's an adult ("Dog number 1 is an adult, and is 5 years old") or a puppy ("Dog number 2 is still a puppy 🐶")
4. Run the function for both test datasets

HINT: Use tools from all lectures in this section so far 😉

TEST DATA 1: Julia's data [3, 5, 2, 12, 7], Kate's data [4, 1, 15, 8, 3]
TEST DATA 2: Julia's data [9, 16, 6, 8, 3], Kate's data [10, 5, 6, 1, 4]
const checkDogs = function (dogsJulia, dogsKate) {
  const juliaDogs = dogsJulia.slice(1, 3);
  const juliaAndKateDogs = juliaDogs.concat(dogsKate);
  juliaAndKateDogs.forEach((dog, index) => {
    dog >= 3
    ? console.log(
      `Dog number ${index + 1} is an adult, and is ${dog} years old`,
    )
    : console.log(`Dog number ${index + 1} is still a puppy 🐶`);
  });
};
checkDogs([3, 5, 2, 12, 7], [4, 1, 15, 8, 3]);
checkDogs([9, 16, 6, 8, 3], [10, 5, 6, 1, 4]);

//map returns a new array containing the results of applying an operation on all original array elements

//map method

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const eurToUsd = 1.1;

const movementsUsd = movements.map(mov => mov * eurToUsd);
console.log(movementsUsd);

//using for of loop
const movementUsdFor = [];
for (const mov of movements) {
  movementUsdFor.push(mov * eurToUsd);
}
console.log(movementUsdFor);

const filterArr = movements.filter(mov => mov > 1000);
console.log(filterArr);

*/
// Coding Challenge #2

/* 
Let's go back to Julia and Kate's study about dogs. This time, they want to convert dog ages to human ages and calculate the average age of the dogs in their study.

Create a function 'calcAverageHumanAge', which accepts an arrays of dog's ages ('ages'), and does the following things in order:

1. Calculate the dog age in human years using the following formula: if the dog is <= 2 years old, humanAge = 2 * dogAge. If the dog is > 2 years old, humanAge = 16 + dogAge * 4.
2. Exclude all dogs that are less than 18 human years old (which is the same as keeping dogs that are at least 18 years old)
3. Calculate the average human age of all adult dogs (you should already know from other challenges how we calculate averages 😉)
4. Run the function for both test datasets

TEST DATA 1: [5, 2, 4, 1, 15, 8, 3]
TEST DATA 2: [16, 6, 10, 5, 6, 1, 4]

GOOD LUCK 😀
*/

const calcAverageHumanAge = function (ages) {
  const dogHumanAge = ages.map(ages => (ages <= 2 ? ages * 2 : 16 + ages * 4));
  const adultDogs = dogHumanAge.filter(age => age >= 18);

  const averageDogAge =
    adultDogs.reduce((acc, curr) => acc + curr, 0) / adultDogs.length;

  console.log(dogHumanAge);
  console.log(adultDogs);
  console.log(averageDogAge);
};
calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
calcAverageHumanAge([16, 6, 10, 5, 6, 1, 4]);
