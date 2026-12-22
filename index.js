console.log("Hello, World!");
console.log("code with Barshan Ghosh");
console.log("I love javascript!");
//now we will learn about the variables in javascript

Name="Tony Stulk";
age=24;
console.log(age);
console.log(Name);
//it is not the right way to declare the variable in javascript because it will create a global variable and it is not a good practice to create a global variable because it will create a lot of problems in the future. so we will use var, let and const to declare the variable in javascript.
let name = "Barshan Ghosh";
console.log(name);
//let is used to declare a variable in javascript and it is block scoped variable. it means that the variable can only be accessed within the block in which it is declared. it is not accessible outside the block. it is a good practice to use let to declare a variable in javascript because it will create a block scoped variable and it will not create a global variable.
var age = 24;
console.log(age);

//const is used to declare a variable which can't be re-declared or updated.
const weight = 70;
console.log(weight);

//now data types in javascript
//data types is used to define the type of data that a variable can hold. 

let number = 24;
let string = "Barshan Ghosh";
let boolean = true;
let undefinedValue = undefined;
let nullValue = null;
let bigIntValue = 1234567890123456789012345678901234567890n;
let symbolValue = Symbol("Barshan Ghosh");
console.log(number);
console.log(string);
console.log(boolean);
console.log(undefinedValue);
console.log(nullValue);
console.log(bigIntValue);
console.log(symbolValue);//symbol is a unique and immutable data type that can be used as an identifier for object properties. It is not a primitive data type like number, string, boolean, undefined, null, and bigInt. It is a special data type that is used to create unique identifiers for object properties.



