// Chapter 4 



// Question 1:

// Declare a 3 variables in one statementn . 




// Answer:

// let firstName = "Asad", lastName = "Khan", age = "23";






// Question 2:

// Declare 5 legal & illegal variables name 





// Answer:
// Legal variable Names 
// let userName = "Asad";
// let $price = 23;
// let _email = "asad@email.com";
// let myVariable2 = "welcome";
// let city_name = "karachi";

// // illegal variable Names 

// let 1user = "ali";
// let @name ="khan";
// let 1user name = "ahmed";
// let #price = 77;
// let 1user = "ali";
// let function ="work";






// Question 3:

// Display this in your browser 




// Answer:

// < !DOCTYPE html >
//     <html lang="en">
//         <head>
//             <meta charset="UTF-8">
//                 <meta name="viewport" content="width=device-width, initial-scale=1.0">
//                     <title>Variable Naming Rules</title>
//                 </head>
//                 <body>
            //         <h1>Rules for naming js variables</h1>

            //         <script>
            //             document.write("variable names can only contain letter,number,$,and _")

            //             document.write("variable must begin with a letter, $,or _")

            //             document.write("variable names are case sensitive ")

            //             document.write("variable names should not be js reserved keyword")



            //         </script>
            //     </body>
            // </html>




















// Chapter 5


// Question 1:

// write a program that takes two number & them in a new myVariable2. show the result in your number 




// Answer:

// let num1 = 5;
// let num2 = 7;
// let sum = num1 + num2;
// document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");




// Question 2:

// repeat task 1 for  subtraction , multiplication ,division & modulus. 




// Answer:

// let num1 = 10;
// let num2 = 5;

// document.write("Subtraction: " + (num1 - num2) + "<br>");
// document.write("Multiplication: " + (num1 * num2) + "<br>");
// document.write("Division: " + (num1 / num2) + "<br>");
// document.write("Modulus: " + (num1 % num2) + "<br>");






// Question 3:

// Do the following using JS Mathematical Expressions




// Answer:

// let value;
// document.write("Value after variable declaration is: " + value + "<br>");

// value = 5;
// document.write("Initial value: " + value + "<br>");

// value++;
// document.write("Value after increment is: " + value + "<br>");

// value = value + 7;
// document.write("Value after addition is: " + value + "<br>");

// value--;
// document.write("Value after decrement is: " + value + "<br>");

// let remainder = value % 3;
// document.write("The remainder is: " + remainder + "<br>");












// Question 4:

// Calculate cost of 5 movie tickets (1 ticket = 600 PKR).





// Answer:


// let ticketPrice = 600;
// let totalCost = ticketPrice * 5;
// document.write("Total cost to buy 5 tickets is " + totalCost + " PKR<br>");


// Question 5:

// Display multiplication table of any number. 





// Answer:

// let num = 4;
// document.write("<h3>Multiplication Table of " + num + "</h3>");
// for(let i = 1; i <= 10; i++) {
//   document.write(num + " x " + i + " = " + (num * i) + "<br>");
// }



// Question 6:

// Temperature Converter





// Answer:

// Celsius to Fahrenheit
// let celsius = 25;
// let fahrenheit = (celsius * 9/5) + 32;
// document.write(celsius + "°C is " + fahrenheit + "°F<br>");

// // Fahrenheit to Celsius
// fahrenheit = 70;
// celsius = (fahrenheit - 32) * 5/9;
// document.write(fahrenheit + "°F is " + celsius.toFixed(1) + "°C<br>");



// Question 7:

// Shopping Cart System





// Answer:


// let item1Price = 500;
// let item2Price = 700;
// let item1Qty = 2;
// let item2Qty = 3;
// let shippingCharges = 150;

// let totalCost = (item1Price * item1Qty) + (item2Price * item2Qty) + shippingCharges;

// document.write("<h3>Shopping Cart</h3>");
// document.write("Total cost of your order is " + totalCost + " PKR<br>");


// Question 8:

// Marks & Percentage





// Answer:


// let totalMarks = 850;
// let obtainedMarks = 700;
// let percentage = (obtainedMarks / totalMarks) * 100;

// document.write("<h3>Marks Sheet</h3>");
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + obtainedMarks + "<br>");
// document.write("Percentage: " + percentage.toFixed(2) + "%<br>");


// Question 9:

// Currency Converter (USD & Riyal to PKR)






// Answer:


// let usd = 10;
// let riyal = 25;
// let totalPKR = (usd * 104.80) + (riyal * 28);

// document.write("Total Currency in PKR: " + totalPKR + "<br>");


// Question 10:


// Arithmetic in Single Expression




// Answer:

// let num = 10;
// let result = ((num + 5) * 10) / 2;
// document.write("Result is: " + result + "<br>");



// Question 11:

// Age Calculator





// Answer:



// let currentYear = 2025;
// let birthYear = 2002;
// let age = currentYear - birthYear;

// document.write("They are either " + (age - 1) + " or " + age + " years old.<br>");

// Question 12:


// The Geometrizer




// Answer:

// let radius = 20;
// let circumference = 2 * 3.142 * radius;
// let area = 3.142 * radius * radius;

// document.write("Radius of circle: " + radius + "<br>");
// document.write("The circumference is: " + circumference + "<br>");
// document.write("The area is: " + area + "<br>");



// Question 13:

// The Lifetime Supply Calculator





// Answer:

// let favoriteSnack = "Chocolate Chip";
// let currentAge = 23;
// let maxAge = 70;
// let perDay = 2;

// let totalSnacks = (maxAge - currentAge) * 365 * perDay;
// document.write("You will need " + totalSnacks + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge + ".<br>");



