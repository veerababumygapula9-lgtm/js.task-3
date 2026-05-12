// Question 1


// Prediction:
// The loop will print numbers from 1 to 20

for(let i = 1; i <= 20; i++) {
    console.log(i);
}

// Output:
// 1
// 2
// 3
// 20

// Explanation:
// The loop starts from 1
// The loop stops when i becomes greater than 20

//Question 2

// Prediction:
// The loop will print all odd numbers from 1 to 50

for(let i = 1; i <= 50; i++) {
    if(i % 2 !== 0) {
        console.log(i);
    }
}

// Output:
// 1
// 3
// 5
// 49

// Explanation:
// The loop starts from 1 and goes up to 50
// If the condition is true, the number is printed


// Question 3

// Prediction:
// The loop will print the multiplication table of 7

for(let i = 1; i <= 10; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}

// Output:
// 7 x 1 = 7


// Explanation:
// The result is printed in multiplication table format

// Question 4

// Prediction:
// The while loop will print numbers from 20 to 1

let i = 20;

while(i >= 1) {
    console.log(i);
    i--;
}

// Output:
// 20
// 1

// Explanation:
// The variable i starts from 20
// The while loop runs until i is greater than or equal to 1
// After printing each number, i decreases by 1

// Question 5

// Prediction:
// The loop will calculate the total sum from 1 to 100

let sum = 0;

for(let i = 1; i <= 100; i++) {
    sum = sum + i;
}

console.log(sum);

// Output:
// 5050

// Explanation:
// The variable sum starts with 0
// The loop runs from 1 to 100

// Question 6

// Prediction:
// The loop will print all array values one by one

let fruits = ["apple", "banana", "orange", "grapes"];

for(let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Output:
// apple
// banana
// orange
// grapes

//Question 7

// Prediction:
// The loop will count all even numbers from 1 to 50

let count = 0;

for(let i = 1; i <= 50; i++) {
    if(i % 2 === 0) {
        count++;
    }
}

console.log(count);

// Output:
// 25

// Explanation:
// The loop runs from 1 to 50

// Question 8

// Prediction:
// The loop will print stars in increasing pattern

for(let i = 1; i <= 5; i++) {
    let pattern = "";

    for(let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}

// Output:
// *
// **
// *
// **
// ***

// Explanation:
// Each row is printed line by line


// Question 9

// Prediction:
// The function will print "Welcome to JavaScript"

function welcome() {
    console.log("Welcome to JavaScript");
}

welcome();

// Output:
// Welcome to JavaScript

// Question 10

// Prediction:
// The function will accept a name and print greeting message

function greet(name) {
    console.log("Hello " + name);
}

greet("Veera");

// Output:
// Hello Veera


// Question 11

// Prediction:
// The function will add two numbers and return the result

function add(a, b) {
    return a + b;
}

let result = add(10, 20);

console.log(result);

// Output:
// 30


// Question 12

// Prediction:
// The function will add salary and bonus and return total salary

function totalSalary(salary, bonus) {
    return salary + bonus;
}

let totalAmount = totalSalary(50000, 5000);

console.log(totalAmount);

// Actual Output:
// 55000

// Explanation:
// The function totalSalary() takes salary and bonus as parameters
// Both values are added using +
// The final amount is returned
// console.log() prints the total salary

// Question 13

// Prediction:
// The loop will print all object keys and values

let student = {
    name : "Rahul",
    course : "JavaScript",
    marks : 95
};

for(let key in student) {
    console.log(key + " : " + student[key]);
}

// Output:
// name : Rahul
// course : JavaScript
// marks : 95

// Explanation:
// forin loop is used to iterate object properties
// Both key and value are printed


// Question 14

// Prediction:
// The function will compare two numbers and return the largest number

function largest(a, b) {
    if(a > b) {
        return a;
    } else {
        return b;
    }
}

let largestNumber = largest(10, 50);

console.log(largestNumber);

// Actual Output:
// 50

// Explanation:
// The function largest() takes two numbers as parameters
// if condition checks which number is greater
// The greater number is returned
// console.log() prints the final output


// Question 15

// Prediction:
// The program will print employee details and salary after bonus

let employee = {
    name: "Rahul",
    department: "IT",
    salary: 50000
};

function addBonus(salary, bonus) {
    return salary + bonus;
}

let finalSalary = addBonus(employee.salary, 5000);

console.log("Employee Name: " + employee.name);
console.log("Department: " + employee.department);
console.log("Salary: " + employee.salary);
console.log("Salary after bonus: " + finalSalary);

// Output:
// Employee Name: Rahul
// Department: IT
// Salary: 50000
// Salary after bonus: 55000

// Explanation:
// employee object stores employee details
// addBonus() function takes salary and bonus as parameters
// console.log() prints all employee information