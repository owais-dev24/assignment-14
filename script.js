var city = prompt("Enter your city name:");

if (city === "Karachi") {
    document.write("Welcome to city of lights");
}
else {
    document.write("Welcome to " + city);
}
var gender = prompt("Enter your gender (male/female):");

if (gender === "male") {
    document.write("Good Morning Sir");
}
else if (gender === "female") {
    document.write("Good Morning Mam");
}
else {
    document.write("Please enter a valid gender (male or female)");
}



var signalColor = prompt("Enter the color of road traffic signal (Red, Yellow, Green):");

if (signalColor === "Red") {
    document.write("Must Stop");
}
else if (signalColor === "Yellow") {
    document.write("Ready to move");
}
else if (signalColor === "Green") {
    document.write("Move now");
}
else {
    document.write("Please enter a valid signal color (Red, Yellow, or Green)");
}


var fuel = +prompt("Enter remaining fuel in your car (in litres):");

if (fuel < 0.25) {
    document.write("Please refill the fuel in your car");
}
else {
    document.write("You have enough fuel");
}


var a = 4;

if (++a === 5) {
    alert("given condition for variable a is true");
}


// b.
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

// c.
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}

// d.
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

// e.
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}



 // Question 6

 // Take input for marks of three subjects
var subject1 = +prompt("Enter marks obtained in Subject 1:");
var subject2 = +prompt("Enter marks obtained in Subject 2:");
var subject3 = +prompt("Enter marks obtained in Subject 3:");

// Total marks
var totalMarks = 300;

// Calculate total obtained marks
var obtainedMarks = subject1 + subject2 + subject3;

// Calculate percentage
var percentage = (obtainedMarks / totalMarks) * 100;

// Initialize grade and remarks
var grade;
var remarks;

// Determine grade and remarks based on percentage
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

// Display the result
document.write("<h2>Marks Sheet</h2>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);

// Question 7 

// Guess Game
var secretNumber = 7; 
var userGuess = +prompt("Guess the secret number (1 to 10):");

if (userGuess === secretNumber) {
    alert("Bingo! Correct answer");
}
else if (userGuess + 1 === secretNumber) {
    alert("Close enough to the correct answer");
}
else {
    alert("Try again!");
}


//Question 8
// Check if number is divisible by 3
var number = +prompt("Enter a number:");

if (number % 3 === 0) {
    alert("The number is divisible by 3");
}
else {
    alert("The number is not divisible by 3");
}


// Question 9

// Check if number is even or odd
var number = +prompt("Enter a number:");

if (number % 2 === 0) {
    alert("The number is even");
}
else {
    alert("The number is odd");
}

// Question 10 
// Temperature message program
var T = +prompt("Enter temperature:");

if (T > 40) {
    alert("It is too hot outside.");
}
else if (T > 30) {
    alert("The Weather today is Normal.");
}
else if (T > 20) {
    alert("Today’s Weather is cool.");
}
else if (T > 10) {
    alert("OMG! Today’s weather is so Cool.");
}
else {
    alert("It's very cold today!");
}

//Question 11
// Simple calculator using if statements
var firstNumber = +prompt("Enter first number:");
var secondNumber = +prompt("Enter second number:");
var operation = prompt("Enter operation (+, -, *, /, %):");
var result;

if (operation === "+") {
    result = firstNumber + secondNumber;
}
else if (operation === "-") {
    result = firstNumber - secondNumber;
}
else if (operation === "*") {
    result = firstNumber * secondNumber;
}
else if (operation === "/") {
    result = firstNumber / secondNumber;
}
else if (operation === "%") {
    result = firstNumber % secondNumber;
}
else {
    result = "Invalid operation!";
}

document.write("Result: " + result);
