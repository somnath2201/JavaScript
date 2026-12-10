'use strict';
/* 

What is javaScript : Javascript is a high level, prototype based, object oriented, multi paradigm, interpreted or just-in-time compiled, dynamic, single threaded, garbage collected programming language with first class functions and a non blocking event loop concurrency model.

High level :- every program that runs in a computer needs some hardware resources such as memory or CPU to do the work. In JS/python(high level lang) , we do not have to manage resources as compared to low level lang like C. Abstractions take all of the work away from us, making it easy to learn and use but downside is programs will never be as fast and optimized as C.

garbage-collection  : algorithm inside JS engine that automatically removes old unused objects from the computer's memory in order not to clog it up with unnecessary items.

interpreted or JIT compiled language : every program needs to be written in 0 or 1 (machine code).Since we cant write machine code, that human written code needs to be compiled or interpreted .JS engine does this job for us.

multi-paradigm :In coding, paradigm is a mindset or way of structuring code which will direct your coding style and technique. E.g. procedural, Object-oriented programming (OOP) or functional programming(FP). Paradigm can be imperative or declarative.

prototype based object-oriented : everything is JS is an object other than primitives. Also there is a concept of prototype. Like array prototype from where we can use the array methods. This array prototype contains all the array methods. The arrays which we create then inherits all the methods from this blueprint.

First-class functions : In a language with first-class functions, functions are simply treated as variables. We can pass them into functions, and return them from variables.

Dynamic : JS is dynamically typed, i.e. we don't assign data-types to variables, JS identifies it himself. Also we can reassign variables.

Single-threaded : concurrency model means how the JS engine handles multiple tasks happening at the same time. JS runs in one single thread , so it can only do one thing at a time.In computing a thread is like a set of instructions that is executed in computer's CPU, a thread is where the code is actually  executed in the machine's processor. to achieve a non-blocking behaviour, we use event loop

Non- blocking event loop : Event loop takes long running tasks, executes them in the 'background', and puts them in the main thread once they are finished.
------------------------------------------------------------------
------------------------------------------------------------------

 ******** WHAT IS A JAVASCRIPT ENGINE? ***********************

 A JS engine is a computer programme that executes javascript code.Every browser has its own javascript engine, but the most well known is the Google's V8. The V8 engine powers Google Chrome, but also node.js,the JS runtime which is used to build server side applications with JS (outside of any browser).

How it works:-  Any JS engine always contains a call stack and a heap. The call stack is where our code is actually executed using something called execution context. And the heap is an unstructured memory pool which stores all the objects that application needs.

Compilation vs interpretation :- computer processor only understands zeros at once. And that's therefore, every single computer programme ultimately needs to be converted into this machine code. And this can happen using compilation or interpretation. 
So in compilation, the entire source code is converted into machine code at once. And this machine code is then written into a portable file that can be executed on any computer. So we have two different steps here. 1st the machine code is built, and then it is executed in the cpu, so in the processor and the execution can happen way after the compilation, of course. For example, any application that you're using on your computer right now has been compiled before, and you're now executing it way after its compilation.
On the other hand, in interpretation, there is an interpreter which runs through the source code and executes it line by line. So here we do not have the same two steps as before. Instead, the code is read and executed all at the same time. Of course, the source code still needs to be converted into machine code, but it simply happens right before it's executed and not ahead of time. 
Now, javascript used to be a purely interpreted language, but the problem with interpreted languages is that they are much, much slower than compiled languages. This used to be ok for javascript, but now with modern JS and fully fledged web applications that we built and used today, low performance is no longer acceptable. Just imagine you were using Google Maps in your browser and you were dragging the map. And each time you dragged, it would take 1s for it to move. It would be completely unacceptable, right?

Now, many people still think that javascript is an interpreted language, but that's not really true anymore. So instead of simple interpretation, modern javascript engine now use a mix between compilation and interpretation, which is called just in time compilation(JIT). This approach basically compiles the entire code into machine code at once and then executes it right away. So we still have the two steps of regular ahead of time compilation. But there is no portable file to execute. And the execution happens immediately after compilation. Yes, this is perfect for javascript, as it's really a lot faster than just executing code line by line.
 
Let's now understand how this works in the particular case of javascript. So as a piece of javascript code enters the engine, the first step is to parse the code, which essentially means to read the culture. During the parsing process, the code is parsed into a data structure called the abstract syntax tree, or AST. This works by first splitting up each line of code into pieces that are meaningful to language, like the concept or function keywords, and then saving all these pieces into the tree in a structured way. This step also cheques if there are any syntax errors. And the resulting tree will later be used to generate the machine code.So this tree has absolutely nothing to do with DOM tree. It is not related in any way. It's just a representation of our entire code inside the engine.

Anyway, the next step is compilation, which takes the generated AST and compiles it into machine code,this machine code then gets executed right away. Because remember, modern javascript engine uses just in time compilation. And remember, execution happens in the javascript engines call stack. For optimization strategies JS engine create a very unoptimized version of machine code in the beginning, just so that it can start executing as fast as possible. Then in the background, this code is being optimised and recompiled during the already running programme execution. And this can be done multiple times. And after each optimization, the unoptimized code is simply swept for the new, more optimised code without ever stopping execution, of course. And this process is what makes modern engines such as V8 so fast.And all this parsing, compilation and optimization happens in some special threads inside the engine that we cannot access from our code. So completely separate from the main thread that is basically running in the call stack, executing our own code. 

 let's also take a look at what the javascript runtime is which is the browser. And by doing this, we can get the bigger picture of all the pieces fit together when we use javascript. And so this is a really important slide. So we can imagine a javascript runtime as a big box or a big container, which includes all the things that we need in order to use javascript. In this case, in the browser. In the heart of any javascript runtime is always a javascript engine. So exactly the one we've been talking about. That's why it makes sense to talk about engines and runtimes together . Without an engine, there is no runtime, and there is no javascript at all. However, the engine alone is not enough. In order to work properly, we also need access to the web API's.So that's everything related to the dom or timers, or even the console.log that we use all the time. So essentially, web apis are functionalities provided to the engine, but which are actually not part of the javascript language itself. Javascript simply gets access to these apis through the global window object, but it still makes sense that the web apis are also part of the runtime. Because, again, a runtime is just like a box that contains all the javascript related stuff that we need. Next, a typical javascript runtime also includes a so called callback queue. This is a data structure that contains all the callback functions that are ready to be executed. For example, we attach event handler functions to dom elements, like a button to react to certain events, right? And these events handler functions are also caused callback functions. So as the event happens, for example, a click, the call function will be called. And here is how that actually works behind the scenes. So the first thing that actually happens after the event is that the callback function is put into the callback queue. Then when the call stack is empty, the callback function is passed to the stack so that it can be executed. And this happens by something called the event loop. So basically, the event loop takes callback functions from the callback queue and puts them in the call stack so that they can be executed. And event loop is how javascript not blocking concurrency model is implemented. Well, here is an overview of how that works. 

However, it's also important to remember that javascript can exist outside of browsers. For example, in node.js. And so here is what in node.js javascript runtime looks like. It's pretty similar, but since we don't have a browser, of course we can't have the web api's, because it's a browser who provides these. Instead, we have multiple C++ findings and a so called thread pool.

  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

  //Execution Context AND THE Call Stack

Let's suppose that our code just finished compiling. So the count is now ready to be executed.Then a so called Global Execution context is created for the top level code. And top level code is basically code that is not inside any function. So again, in the beginning, only the code that is outside of functions will be executed. And this makes sense, right? Functions should only be executed when they are called. 

Here this name variable declaration is clearly top level code, right? And therefore it will be executed in a global execution context. Next we have two functions, one expression and one declaration. So these will also be declared so that they can be called later. But the code inside the functions will only be executed when the functions are called. So we know that a global execution context is created for top level code.

An Execution context is an abstract concept. But I define it basically as an environment in which a piece of javascript is executed. It's like a box that stores all the necessary information for some code to be executed, such as local variables or arguments passed into a function. So javascript code always runs inside an execution context. And to make this a bit more intuitive, let's imagine you order a pizza in a take away. So usually that pizza comes in a box, right? And it might also come with some other stuff that is necessary for you to eat a pizza, such as cutlery or a receipt, so that you can actually pay for the pizza before eating it. So in this analogy, the pizza is the javascript code to be executed at the box is, of course, the execution context for our pizza. And that's because eating the pizza happens inside the box, which is then the environment for eating pizza. The box also contains cutlery and the receipt, which are necessary to eat a pizza. Or in other words, to execute the code.


Now, in any javascript project, no matter how large it is, there's only ever one global execution context. It's always there as the default context, and it's where top level code will execute. And speaking of execute, now that we have an environment where the top level code can be executed, it finally is executed. And there is not a lot to say about the execution itself. It's just the computer cpu processing the machine code that it received.  And once this first code, so the top level code is finished, functions finally start to execute as well. And here is how that works. For each and every function call, a new execution context will be created containing all the information that is necessary to run exactly that function and the same goes for methods,  because they are simply functions attached to objects. All these execution contexts together make up the call stack.Now, when all functions are done executing, the engine will basically keep waiting for callback functions to arrive so that it can execute these. For example, a callback function associated with a click event. And remember that it's the event loop who provides these new callback functions. 

And the first thing that's inside any execution context is a so called variable environment. In this environment, all our variables and function declarations are stored. And there is also a special arguments object. This object contains, as the name says, all the arguments that were passed into the function that the current execution context belongs to. Because remember, each function gets its own execution context as soon as the function is called. So basically all the variables that are somehow declared inside a function will end up in its variable environment. However, a function can also access variables outside of the function, and this works because of something called the scope chain . the scope chain basically consists of references to variables that are located outside of the current function and to keep track of the scope chain, it is stored in each execution context. Finally, each context also gets a special variable called the this keyword. The content of the execution context, so variable environment, scope chain and this keyword is generated in a so called creation phase, which happens right before execution. Execution contexts belonging to arrow functions do not get their own arguments Keyword, nor do they get the this keyword .So basically, arrow functions don't have the arguments object and the this keyword. Instead, they can use the argument's object and this keyword from their closest regular function parent. And this is an extremely important detail to remember about arrow functions.So these are the things that are necessary to run each function, as well as the code in the top level .

Let's try to simulate the creation phase for this code example here . We will get one global execution context and 1 for each function. So 1 for the 1st function and 1 for the second function. In a global context, we have the name variable declaration, the first and second function declarations, as well as the X variable declaration. For the functions, the variable environment will literally contain all the code of a particular function. Now the value of X is marked as unknown here, because this value is the result of the first function that we didn't run yet. But we will simulate this in the next slide. Now, technically, none of these values actually become known during the creation phase, but only in the execution phase. So this is not 100 percent accurate here, but it's just to illustrate how these execution contexts work.  Anyway, now, in the first function, we have the a variable set to 1 and the b variable, which once again requires a function call in order to become known. Finally, the variable environment of the second function contains the C variable set to 2. And since this is a regular function, so not an arrow function, it also has the arguments object. And this object is an array which contains all the arguments that were passed into the function when it was called. In this case, as you can see, that 7 and 9. Quite simple right Well, it's simple because this is an extremely small amount of code But now imagine there are hundreds of execution contexts for hundreds of functions. How will the engine keep track of the order in which functions were called? And how will it know where it currently is in the execution. Well, that's where the call stack finally comes in. And remember that the call stack, together with the memory heap, makes up the javascript engine itself. But what actually is the call stack. Well, it's basically a place where execution contexts get stacked on top of each other in order to keep track of where we are in the programmes execution .So the execution context that is on top of the stack is the one that is currently running. And when it's finished running, it will be removed from the stack, and execution will go back to the previous execution context. And using the analogy from before, it is as if you bought pizzas with some friends. Each friend has a pizza box. And then you put the boxes on top of each other, forming a stack in order to keep track which pizza belongs to each friend Now all this sounds a bit abstract doesn't it? 

And so to demonstrate how to call stack works, let's walk through this code example together so that I can show you exactly what happens. 

So once the code is compiled, top level code will start execution. And then, as we learned in the beginning of the lecture, a global execution context will be created for the top level code. Once the code is compiled the top level code starts it's execution. Then a Global E.C. will be created for the top level code. Here all the code outside of any function will be executed. This global E.C. will be put in call stack. And since it is at the top of the stack, it is the place where the code is currently being executed. Here is a variable decalration and the first and second functions declared. In last line we declare the x variable with the value returned while calling the first function. So on calling a function immediately, its own Execution context gets created so that it can run the code which is inside the body and it is put in top of the previous context( this is the new current E.C.). so now we have a variable declaration inside the function, so it will be put in the variable environment of the first (current) exection context and not in the global context. And now there is another function call (second). So now we move to the second function. So since it was called , a new E.C. gets created right away and is pushed on top of call stack and is the active context. For now, the execution of the first function is now paused. So we are running the second function. Once the second function returns, the paused first function will continue executing. It has to work this way because Javascript has only one thread of execution and so it can only do one thing at a time. Now we have a return statement. This means function will finish its execution. For the call stack it means that the function's execution context will be popped off the stack and disapper from the computer's memory( might keep living in memory). The previous E.C. will now be the active Execution Context. Without the call stack stack ,how would the engine know which function had been executed before. Call stack is like a map for the JS engine. and finally the first function also returns, and its E.c. gets popped off the stack. And now we are on to the previous execution context which is the global execution context and is the current context now. Now the returned value is finally assigned to x and the execution is finished. The program will now actually stay in this state forever until it is eventually finished(like when we close the browser), then only the global execution context gets popped off the stack. This is how the call stack work. 

-----------------------------------------------------------------
-----------------------------------------------------------------

*********** SCOPE AND SCOPE CHAIN ****************

Scoping : How our program's variables are organized and accessed. "Where do variables live?" or  "Where can we access a certain variable, and where not?". 

Lexical scoping : Scoping is controlled by placement of functions and blocks in the code. 

Ex. a function written inside another function has access to the variables of the parent function. 

Scope : Space or environment in which a certain variable is declared(variable environment is case of functions which is stored in function execution context). There is functions scope, block scope and global scope.

Scope of a variable : Region of our code where a certain variable can be accessed.


The scope chain : If one scope needs to use a certain variable but cannot find it in current scope then it will loop up the scope chain and try to find the variable in the parent scope . If it can find, it will use it otherwise give error. This is called variable lookup. This does not work the other way around. Outer scope does not have access to the variables of the inside scope.

From ES6, blocks also created scopes. But only work for let and const. Remember, var is function scoped. Here the millenial variable is part of the first function scope and not the block scope. Let and const are only block scope. 

Here our purple block scope does not get access to any variable from the yellow second function scope and the same the other way around. It is because of lexical scoping. So the way we can access variables depends on where the scope is placed on the code. In this case none of the two scopes are written inside on one another , they are both child scopes of the first function. We can say they are sibling scopes. So by rules of lexical scoping , they cannot have access to one another’s variables simply because one is not written inside of another one. We can say the scope chain only works upwards and not sideways.



function calcAge(birthYear) {
  const age = 2037 - birthYear;

  function printAge() {
    let output = `${firstName} You are ${age} , born in ${birthYear}`;
    console.log(output);

    if (birthYear >= 1981 && birthYear <= 1996) {
      var millenial = true;
      //creating new variable with same name as outer scope variable
      const firstName = 'steven';

      //Reassigning outer scope's variables
      output = 'NEW OUTPUT';
      const str = `Oh! you are a millenial, ${firstName}`;
      console.log(str);

      function add(a, b) {
        return a + b;
      }
    }
    console.log(millenial);
    // console.log(add(2, 3));
    console.log(output);
  }
  printAge();
  return age;
}

const firstName = 'Somnath';
calcAge(1991);

-----------------------------------------------
-----------------------------------------------

*************Variable environment - Hoisting and TDZ

Hoisting : Makes some types of variables accessible / usable in the code before they are actually declared. "Variables lifted to the top of their scope".

BEhind the scenes : Before execution , code is scanned for variable declarations and for each variable a new property is created in the variable environment object.

Hoisting does not work the same for all variable types : 

The Temporal Dead Zone (TDZ) is the period between entering a scope and the point where a let, const, or class variable is initialized; accessing it during this time throws a ReferenceError, unlike var, which is initialized as undefined.



console.log(addDecl(2, 3));
// console.log(addExpr(2, 3));
// console.log(addArrow(2, 3));

function addDecl(a, b) {
  //hoisted to the top of the scope
  return a + b;
}

const addExpr = function (a, b) {
  //In temporal dead zone
  return a + b;
};

var addArrow = (a, b) => a + b;

//example
console.log(numProducts); //var is hoisted to the top of the scope with undefined

if (!numProducts) deleteShopping();

var numProducts = 10;

function deleteShopping() {
  console.log('All products deleted');
}
  ---------------------------------------------
  ---------------------------------------------

***** How the this keyword works ?

this keyword / variable : Special variable that is created for every execution context (every function). Takes the value of( points to) the "owner" of the function in which the this keyword is used.

console.log(this);

const calcAge = function (birthYear) {
  console.log(2037 - birthYear);
  console.log(this);
};

calcAge(2000);

const calcAge1 = birthYear => {
  console.log(2037 - birthYear);
  console.log(this);
};

calcAge1(2000);

const somnath = {
  year: 2000,
  calcAge: function () {
    console.log(this);
    console.log(2037 - this.year);
  },
};
somnath.calcAge();

const somnath2 = {
  year: 2017,
};

somnath2.calcAge = somnath.calcAge;
somnath2.calcAge();


const somnath = {
  firstName: 'Somnath',
  year: 1991,
  calcAge: function () {
    console.log(2037 - this.year);

    //   const self = this;
    //   const isMillenial = function () {
    //     console.log(self);
    //     console.log(self.year >= 1981 && self.year <= 1996);
    //   };
    //   isMillenial();
    // },

    const isMillenial = () => {
      console.log(this);
      console.log(this.year >= 1981 && this.year <= 1996);
    };
    isMillenial();
  },
  greet: function () {
    console.log(`Hey! ${this.firstName}`);
  },
};

somnath.calcAge();

//Arguments keyword
const addExpr = function (a, b) {
  //In temporal dead zone
  console.log(arguments);
  return a + b;
};

addExpr(2, 5);

var addArrow = (a, b) => {
  console.log(arguments);

  return a + b;
};

addArrow(3, 5);
---------------------------------------


*********** THe memory management in javascript

Every value we create in JavaScript goes through a memory lifecycle.

1) Allocate memory :  Whenever we assign a value to a new variable, The engine automatically locates (reserves) a piece of memory to store the value. 

2) Use memory  : While code  is running the value is written, read and updated in the allocated piece of memory. 

3) Release memory:  When  no longer needed ,the value is deleted from memory to free up resources. The released memory is used for new values.

------------------------------------------
-----------------------------------------



*/
//Object references in practice ( Shallow vs deep copy )

const jessica1 = {
  firstName: 'jessica',
  lastName: 'william',
  age: 27,
};

function marryPerson(originalPerson, newLastName) {
  originalPerson.lastName = newLastName;
  return originalPerson;
}

const marriedJessica = marryPerson(jessica1, 'Davies');

// const marriedJessica = jessica1;

// marriedJessica.lastName = 'Davies';

console.log('Before:', jessica1);
console.log('After:', marriedJessica);

const jessica = {
  firstName: 'jessica',
  lastName: 'william',
  age: 27,
  family: ['Alice', 'Bob'],
};
//Shallow copy
// const jessicaCopy = { ...jessica };

// jessicaCopy.lastName = 'Davies';

// console.log(jessica, jessicaCopy);

// jessicaCopy.family.push('Mary');
// jessicaCopy.family.push('John');

// console.log('Before:', jessica);
// console.log('After:', jessicaCopy);

//Deep copy

const jessicaClone = structuredClone(jessica);

jessicaClone.family.push('Mary');
jessicaClone.family.push('John');

console.log('Original:', jessica);
console.log('clone:', jessicaClone);
