// chapter-26-30

/// question 1

let num1 = Number(prompt("Enter a positive floating point number:"));

let roundVal1 = Math.round(num1);
let floorVal1 = Math.floor(num1);
let ceilVal1 = Math.ceil(num1);

console.log("number: " + num);
console.log("round off value: " + roundVal1);
console.log("floor value: " + floorVal1);
console.log("ceil value: " + ceilVal1);

// question 2

let num2 = Number(prompt("Enter a positive floating point number:"));

let roundVal = Math.round(num2);
let floorVal = Math.floor(num2);
let ceilVal = Math.ceil(num2);

console.log("number: " + num);
console.log("round off value: " + roundVal);
console.log("floor value: " + floorVal);
console.log("ceil value: " + ceilVal);

// question 3

let num = Number(prompt("enter positive , negative number"));

let a = Math.abs(num);
console.log("the absolute value" + num + " is " + a);

// question 4

let dice = Math.floor(Math.random() * 6) + 1;

console.log("random dice value: " + dice);

// question 5

let toss = Math.floor(Math.random() * 2) + 1;

console.log(toss);

if (toss === 2) {
  console.log("random coin value: Heads");
} else {
  console.log("random coin value: Tails");
}

// question 6

let randomNum = Math.floor(Math.random() * 100) + 1;

console.log("random number between 1 and 100: " + randomNum);

// question 7

let userInput = prompt("Enter your weight in kilograms:");
let weight = parseFloat(userInput);

console.log("The weight of user is " + weight + " kilograms");

// question 8

let secretNum = Math.floor(Math.random() * 10) + 1;
let userGuess = Number(prompt("Enter a number between 1 and 10:"));

if (userGuess === secretNum) {
  console.log("Congratulations! You guessed the secret number: " + secretNum);
} else {
  console.log("Try again! The secret number was " + secretNum);
}
