//22 dec 2026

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


//23 dec 2026

//now objects

const student = {
   name: "Barshan Ghosh",
   age:22,
   cgpa:8.2,
   isPass:true
};
console.log(student);

// if i want to see individual data type
console.log(typeof student["name"]);

//now operators
//Arithmetic operators
let a = 10;
let b = 5;
console.log("a+b=" + (a + b));
console.log("a-b=" + (a - b));
console.log("a*b=" + (a * b));
console.log("a/b=" + (a / b));
console.log("a%b=" + (a % b));
console.log("a**b=" + (a ** b));//10^5=100000

//now assignment operators
//+,+=, -=, *=, /=, %=, **=

//now comparison operators
console.log("a == b:" + (a == b));
console.log("a != b:" + (a != b));
console.log("a < b:" + (a < b));
console.log("a > b:" + (a > b));
console.log("a <= b:" + (a <= b));
console.log("a >= b:" + (a >= b));

//now logical operators
console.log("cond1 && cond2:" + (a === 10 && b === 5));
console.log("cond1 || cond2:" + (a > 10 || b === 5));
console.log("!(10<5):" + !(a < b));

//24.12.2026
//conditional statements
// let age=25;
// if(age>18){
//    console.log("You are eligible to vote");
// }
//if else statement
let rollno =101;
if(rollno>100){
   console.log(rollno,"you are eligible for section B");
} else {
   console.log(rollno,"you are eligible for section A");
}

//now else if statement

let mode ="dark";
let color;
if(mode==="dark"){
   color="black";
} 
else if(mode==="light"){
   color="white";
}
else if(mode==="blue"){
   color="blue";
}
else if(mode==="pink"){
   color="pink";
}
//ternary operator
let marks =50;
let result = (marks>30)?"pass":"fail";
console.log(result);
//prompt

// let num = prompt("Enter a number");
// if(num % 5 ===0){
//    console.log(num,"is a multiple of 5");
// }
// else{
//    console.log(num,"is not a multiple of 5");
// }

//for loop

for(let count = 1;count <=5;count++){
   console.log("Barshan Ghosh");
}

//while loop

let i=1;
while(i<=5){
   console.log("code with barshan");
   i++;
}

//do while loop

let j=1;
do{
   console.log("I love javascript");
   j++;
}while(j<=5);

// for of loop

let str= "apple";
for(let i of str){
   console.log("i=",i);
}

let size="Barshan";
let length=0;
for(let val of size){
   console.log("val=",val);
   length++;
}
console.log(length);

//string methods
let text = "Hello, World!";
let newtext=text.toUpperCase();
console.log(text);
console.log(newtext);

let school="      Kankuria High School        ";
let newschool=school.trim();
console.log(school);
console.log(newschool);

//practice
let fullname=prompt("Enter your full name first");
let user_name="@"+fullname+fullname.length;
console.log(user_name);

//now arrays

let students=["barshan","tony","stark","steve"];

console.log(students);
console.log(students[0]);
console.log(students[1]);
console.log(students[2]);
console.log(students[3]);
console.log(students.length);
students[0] = "pritam";
console.log(students[0]);