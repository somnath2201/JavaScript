'use strict';
/* 
const Person = function (firstName, birthYear) {
  //instance properties
  this.firstName = firstName;
  this.birthYear = birthYear;

  // this.calcAge = function () {
  //   console.log(2037 - this.birthYear);
  // }; // bad practice
};
const somnath = new Person('Somnath', 2000);
// console.log(somnath);

Person.prototype.calcAge = function () {
  // console.log(2037 - this.birthYear);
};
somnath.calcAge();
// console.log(somnath.__proto__ === Person.prototype);

//1. new {} empty object is created

//2.function is called, this keyword is set to this {}

//3. {} > linked to a prototype

//4. function automatically return {}

const matilda = new Person('matilda', 1999);
const jack = new Person('jack', 1995);
console.log(matilda, jack);

Person.prototype.species = 'Homo Sapiens';
// console.log(somnath.species, matilda.species);

console.log(somnath instanceof Person);

console.log(somnath.__proto__.__proto__);
//Object.prototype is the top of the prototype chain
console.log(somnath.__proto__.__proto__.__proto__);

console.dir(Person.prototype.constructor);

const arr = [1, 2, 3, 4, 5, 2, 3, 2, 5, 6];
console.log(arr);
console.log(arr.__proto__);
console.log(arr.__proto__ === Array.prototype);
console.log(arr.__proto__.__proto__.__proto__);

Array.prototype.unique = function () {
  return [...new Set(this)];
};
console.log(arr.unique());


const Car = function (make, speed) {
  this.make = make;
  this.speed = speed;
};

Car.prototype.accelerate = function () {
  this.speed += 10;
  console.log(`${this.make} is going at  ${this.speed}km/h`);
};
Car.prototype.brake = function () {
  this.speed -= 5;
  console.log(`${this.make} is going at  ${this.speed}km/h`);
};

const bmw = new Car('BMW', 120);
console.log(bmw);
const mercedes = new Car('Mercedes', 95);

bmw.accelerate();

bmw.accelerate();
bmw.accelerate();
bmw.brake();
bmw.brake();
bmw.brake();


//2.ES6 classes , just a syntactic sugar

//using function expression

// const PersonCl = class(){

// }
class PersonCl {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }
  //Methods will be added to the .prototype property
  calcAge() {
    console.log(2037 - this.birthYear);
  }
  greet() {
    console.log(`Hey ${this.firstName}, how are you`);
  }

  get age() {
    return 2037 - this.birthYear;
  }

  set fullName(name) {
    if (name.includes(' ')) this._fullName = name;
    else alert(`${name} is not a full name`);
  }

  get fullName() {
    return this._fullName;
  }
}

const somnath = new PersonCl('Somnath Mondal', 2000);
console.log(somnath.age);

console.log(somnath);
console.log(somnath.__proto__ === PersonCl.prototype);

PersonCl.prototype.greet = function () {
  //manually setting
  console.log(`Hey ${this.firstName}, how are you`);
};

somnath.greet();

const walter = new PersonCl('walter white', 1996);

PersonC;

//1.Classes are not hoisted
//2.Class are first-class-functions
//3.classes are executed in strict mode

const account = {
  owner: 'somnath',
  movements: [200, 300, 400],
  get latest() {
    return this.movements.slice(-1).pop();
  },
  set latest(mov) {
    this.movements.push(mov);
  },
};

console.log(account.latest);
account.latest = 50;
////////////////////////////////

const Person = function (firstName, birthYear) {
  //instance properties
  this.firstName = firstName;
  this.birthYear = birthYear;
  
  // this.calcAge = function () {
    //   console.log(2037 - this.birthYear);
    // }; // bad practice
  };
  const somnath = new Person('Somnath', 2000);
  console.log(somnath);
  
  Person.hey = function () {
    console.log('Hey there ;))');
    // console.log(this);
  };
  
  Person.hey();
  // somnath.hey();
  // console.log(somnath);
  
  //using function expression
  
  // const PersonCl = class(){
    
  // }
  class PersonCl {
    constructor(fullName, birthYear) {
      this.fullName = fullName;
      this.birthYear = birthYear;
    }
    //Methods will be added to the .prototype property
    calcAge() {
      console.log(2037 - this.birthYear);
    }
    greet() {
      console.log(`Hey ${this.firstName}, how are you`);
    }
    
    get age() {
      return 2037 - this.birthYear;
    }
    
    set fullName(name) {
      if (name.includes(' ')) this._fullName = name;
      else alert(`${name} is not a full name`);
    }
    
    get fullName() {
      return this._fullName;
    }
    
    static hey() {
      console.log('Hey there :)))');
    }
  }
  
  const somnath = new PersonCl('Somnath Mondal', 2000);
  console.log(somnath);
  PersonCl.hey();
  
  //Object.create() > sets the prototype to any object
  
  const personProto = {
    calcAge() {
      console.log(2037 - this.birthYear);
    },
    init(firstName, birthYear) {
      this.firstName = firstName;
      this.birthYear = birthYear;
    },
  };
  
  const steven = Object.create(personProto);
  console.log(steven);
  steven.name = 'steven';
  steven.birthYear = 2000;
  steven.calcAge();
  
  console.log(personProto === steven.__proto__);
  
  const sarah = Object.create(personProto);
  sarah.init('Sarah', 1971);
  sarah.calcAge();
  
  */

// Coding Challenge #1

/* 
1. Use a constructor function to implement a Car. A car has a make and a speed property. The speed property is the current speed of the car in km/h;
2. Implement an 'accelerate' method that will increase the car's speed by 10, and log the new speed to the console;
3. Implement a 'brake' method that will decrease the car's speed by 5, and log the new speed to the console;
4. Create 2 car objects and experiment with calling 'accelerate' and 'brake' multiple times on each of them.

DATA CAR 1: 'BMW' going at 120 km/h
DATA CAR 2: 'Mercedes' going at 95 km/h

GOOD LUCK 😀
*/
// Coding Challenge #2

/* 
1. Re-create challenge 1, but this time using an ES6 class;
2. Add a getter called 'speedUS' which returns the current speed in mi/h (divide by 1.6);
3. Add a setter called 'speedUS' which sets the current speed in mi/h (but converts it to km/h before storing the value, by multiplying the input by 1.6);
4. Create a new car and experiment with the accelerate and brake methods, and with the getter and setter.

DATA CAR 1: 'Ford' going at 120 km/h

GOOD LUCK 😀

//Using ES6 classes

class CarCl {
  constructor(make, speed) {
    this.make = make;
    this.speed = speed;
  }
  
  accelerate() {
    this.speed += 10;
    console.log(`The speed of the car is currently ${this.speed} km/h`);
  }
  brake() {
    this.speed -= 5;
    console.log(`The speed of the car is currently ${this.speed} km/h`);
  }
  
  get speedUs() {
    return this.speed / 1.6;
  }
  
  set speedUS(speed) {
    this.speed = speed * 1.5;
  }
}

const bmw = new CarCl('BMW', 120);
console.log(bmw);
console.log(bmw.speedUs);

bmw.accelerate();
bmw.accelerate();

bmw.speedUS = 50;
console.log(bmw);


const Person = function (firstName, birthYear) {
  //instance properties
  this.firstName = firstName;
  this.birthYear = birthYear;
};

Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};

const Student = function (firstName, birthYear, course) {
  Person.call(this, firstName, birthYear);
  this.course = course;
};

//Linking prototype
Student.prototype = Object.create(Person.prototype);

const mike = new Student('Mike', 2020, 'Computer Science');
console.log(mike);

Student.prototype.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

console.log(mike instanceof Object);
Student.prototype.constructor = Student;
mike.introduce();
mike.calcAge();
console.dir(Student.prototype.constructor);

// Coding Challenge #3


1. Use a constructor function to implement an Electric Car (called EV) as a CHILD "class" of Car. Besides a make and current speed, the EV also has the current battery charge in % ('charge' property);
2. Implement a 'chargeBattery' method which takes an argument 'chargeTo' and sets the battery charge to 'chargeTo';
3. Implement an 'accelerate' method that will increase the car's speed by 20, and decrease the charge by 1%. Then log a message like this: 'Tesla going at 140 km/h, with a charge of 22%';
4. Create an electric car object and experiment with calling 'accelerate', 'brake' and 'chargeBattery' (charge to 90%). Notice what happens when you 'accelerate'! HINT: Review the definiton of polymorphism 😉

DATA CAR 1: 'Tesla' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀
*/

// Coding Challenge #4

/* 
1. Re-create challenge #3, but this time using ES6 classes: create an 'EVCl' child class of the 'CarCl' class
2. Make the 'charge' property private;
3. Implement the ability to chain the 'accelerate' and 'chargeBattery' methods of this class, and also update the 'brake' method in the 'CarCl' class. They experiment with chining!

DATA CAR 1: 'Rivian' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀

//3.
//create a constructor function

const Car = function (make, speed) {
  this.make = make;
  this.speed = speed;
};

Car.prototype.accelerate = function () {
  this.speed += 10;
  console.log(`The current speed of the car is ${this.speed}`);
};
Car.prototype.brake = function () {
  this.speed -= 5;
  console.log(`The current speed of the car is ${this.speed}`);
};

const EV = function (make, speed, charge) {
  Car.call(this, make, speed);
  this.charge = charge;
};
//Link the prototypes
EV.prototype = Object.create(Car.prototype);

EV.prototype.chargeBattery = function (chargeTo) {
  this.charge = chargeTo;
};
EV.prototype.accelerate = function () {
  this.speed += 20;
  this.charge--;
  console.log(
    `${this.make} is going at ${this.speed} km/h, with a charge of ${this.charge}`,
  );
};

const bmw = new EV('BMW', 120, 23);
bmw.accelerate();

bmw.chargeBattery(90);
console.log(bmw);
bmw.accelerate();
bmw.accelerate();
bmw.accelerate();

class PersonCl {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }
  //Methods will be added to the .prototype property
  calcAge() {
    console.log(2037 - this.birthYear);
  }
  greet() {
    console.log(`Hey ${this.firstName}, how are you`);
  }
  
  get age() {
    return 2037 - this.birthYear;
  }
  
  set fullName(name) {
    if (name.includes(' ')) this._fullName = name;
    else alert(`${name} is not a full name`);
  }
  
  get fullName() {
    return this._fullName;
  }
}

class StudentCl extends PersonCl {
  constructor(fullName, birthYear, course) {
    //Needs to happen first
    super(fullName, birthYear);
    this.course = course;
  }
  introduce() {
    console.log(`My name is ${this.fullName} and I study ${this.course}`);
  }
  
  calcAge() {
    console.log('This is the overwritten calcAge');
  }
}

const martha = new StudentCl('Martha Jones', 2012, 'Computer Science');
console.log(martha);

martha.introduce();
martha.calcAge();

//Public interface
class Account {
  locale = navigator.language;
  bank = 'bankist';
  #movements = [];
  #pin;
  
  constructor(owner, currency, pin) {
    this.owner = owner;
    this.currency = currency;
    this.#pin = pin;
    // this.movements = [];
    // this.locale = navigator.language;
    
    console.log(`Thanks for opening an account, ${owner}`);
  }
  
  //Public interface (API)
  getMovements() {
    return this.#movements;
    //Not chainable
  }
  
  deposit(val) {
    this.#movements.push(val);
    return this;
  }
  withdrawal(val) {
    this.deposit(-val);
    return this;
  }
  #approveLoan(val) {
    //Fake method
    return true;
  }
  
  requestLoan(val) {
    if (this.#approveLoan(val)) {
      this.deposit(val);
      console.log(`Loan approved`);
    }
    return this;
  }
}

const acc1 = new Account('Somnath', 'INR', 1111);
acc1.deposit(200).withdrawal(100).withdrawal(140).deposit(400).getMovements();
// acc1.withdrawal(140);

console.log(acc1);
acc1.requestLoan(100);
// Coding Challenge #4

/* 
1. Re-create challenge #3, but this time using ES6 classes: create an 'EVCl' child class of the 'CarCl' class
2. Make the 'charge' property private;
3. Implement the ability to chain the 'accelerate' and 'chargeBattery' methods of this class, and also update the 'brake' method in the 'CarCl' class. They experiment with chining!

DATA CAR 1: 'Rivian' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀
*/

class CarCl {
  constructor(make, speed) {
    this.make = make;
    this.speed = speed;
  }

  accelerate() {
    this.speed += 10;
    console.log(`The speed of the car is currently ${this.speed} km/h`);
    return this;
  }
  brake() {
    this.speed -= 5;
    console.log(`The speed of the car is currently ${this.speed} km/h`);
    return this;
  }

  get speedUs() {
    return this.speed / 1.6;
  }

  set speedUS(speed) {
    this.speed = speed * 1.5;
  }
}

class EV extends CarCl {
  #charge;
  constructor(make, speed, charge) {
    super(make, speed);
    this.#charge = charge;
  }

  chargeBattery(chargeTo) {
    this.#charge = chargeTo;
    return this;
  }
  accelerate() {
    this.speed += 20;
    this.#charge--;
    console.log(
      `${this.make} is going at ${this.speed} km/h, with a charge of ${this.#charge}`,
    );
    return this;
  }
}
const rivian = new EV('Rivian', 120, 56);
console.log(rivian);

rivian.accelerate().accelerate().brake().chargeBattery(60).accelerate();

console.log(rivian.speedUs);
