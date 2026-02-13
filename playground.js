// Function in JavaScript (Traditional)
function add(a, b) {
    return a + b;
}

// console is a JavaScript object, log is a function
// to get the message in your console window (terminal)
console.log(add(10, 20));


// Arrow function
const addArrow = (a, b) => a + b;
console.log("addArrow():", addArrow(20, 30));


// Arrow function with single parameter
const greet = name => 'Namastey, ' + name;
console.log(greet('Rahul'));


// Arrow function with multiple statements
// Example for formatted string
const greeting = name => {
    let message = 'Welcome to playground.js';
    return `Hi, ${message}, ${name}. Enjoy!`;
}

console.log(greeting('Rohit'));
console.log(greeting('Guest'));  // handled undefined case


// One-liner arrow function (square) to return square of the given argument
const square = n => n * n;
console.log("Square of 5:", square(5));


// Arrow function and array
const list = [1, 2, 3, 4, 5];

console.log(`numbers: ${list}`);
console.log(`list: ${list}`);
console.log(`list[2]: ${list[2]}`);

//method of array object in javascript 
list.push(6) //adding
console.log('after appending list : ${list}')
list.pop() //removing last element 
console.log('after appending , list : ${list}')

//using map ()list (array object)
//we are passing callback fi=unction in map()
// callback willtake element one by one from list array and return the process value (double) 
let double = list.map(
   n=> n*2
)
console.log( 'double:${double}')

//write an arrow function to check whether the given age is adult using ternary operator
 let age = 18;
 let result = (age >= 18 )? "person is an Adult": "person is a Minor";
 console.log(result);