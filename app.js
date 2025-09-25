// chap 35-38 start.
// Q1)

// function showDateTime (){
//   var date = new Date();
//   console.log(date);
  
// }
// showDateTime();

// Q2)

// function greet(firstname, lastname){
//     var fullname = firstname+  " "  +lastname;
//     document.write(fullname);
// }
// greet("faisal","Ayan");

// Q3)
// function addTwonumber(num1,num2){
//   return  num1 + num2;
// }

// var firstnumber = +prompt("enter a number");
// var Secondnumber = +prompt("enter a number");

 
// var getval  = addTwonumber(firstnumber , Secondnumber);
// console.log(getval);

// Q4)
// function calculator(num1, num2, operator){
//   if (operator === "+"){
//   return num1 + num2;
//   } 
//   else if(operator === "-"){
//   return num1 - num2;
// }
// else if(operator === "*"){
// return num1 * num2;
// }
// else if(operator === "/"){
//  return num1 / num2;
// }
// else{
//     return "Invalid operator!";
// }
// }
// var num1 = +prompt("Pehla number enter karein");
// var num2 = +prompt("Doosra number enter karein");
// var operator = prompt("Operator enter karein (+, -, *, /)");

// var result = calculator(num1,num2,operator);
// console.log(result);

// Q5)
// function square(num){
// return num * num;
// }
// var num = +prompt("Enter a number");
// console.log(square(num));

// Q6)
// function factorial(n){
// if (n < 0){
//  return "Factorial nagative numebr ka nahi hota"
// }
// var result = 1;
// for(var i = 1; i <= n; i++){
//   result *= i;
// }
// return result;
// }
// var num = +prompt("Enter a number");
// console.log(factorial(num));

// Q7)
// function displayCounting(start, end) {
//   for (let i = start; i <= end; i++) {
//     document.write(i + "<br>"); 
//   }
// }
// displayCounting(1, 10);

// Q8)
// function calculateHypotenuse(base, perpendicular) {
  
//   // Inner function: square nikalna.
//   function calculateSquare(num) {
//     return num * num;
//   }
//   return Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
// }
// var base = +prompt("Enter a base");
// var perpendicular = +prompt("Enetr a  Perpendicular");

// document.write("Hypotenuse = " , calculateHypotenuse(base, perpendicular));

// Q9)
// function calculateArea(width, height) {
//   return width * height;
// }

// // i. Arguments as values
// document.write("Area (values): " + calculateArea(5, 10) + "<br>");

// // ii. Arguments as variables
// var w = 9;
// var h = 13;
// document.write("Area (variables): " + calculateArea(w, h));

// Q10)
// function isPalindrome(str) {
    
//     var  reversed = str.split('').reverse().join('');
//     return str === reversed;
// }

// console.log(isPalindrome("madam"));  
// console.log(isPalindrome("racecar"));
// console.log(isPalindrome("hello"));   

// Q11)
// function capitalizeWords(str) {
//     return str
//         .split(" ") 
//         .map(word => word.charAt(0).toUpperCase() + word.slice(1)) 
//         .join(" "); 
// }
// console.log(capitalizeWords("the quick brown fox")); 

// Q12)
// function findLongestWord(str) {
//     var words = str.split(" ");
//     var longestWord = "";

//     for (var  word of words) {
//         if (word.length > longestWord.length) {
//             longestWord = word;
//         }
//     }

//     return longestWord;
// }
// console.log(findLongestWord("Web Development Tutorial")); 

// Q13)
// function countLetter(str, letter){
//  var count = 0;
//  for(var i = 0; i < str.length; i++){
//  if(str [i] === letter){
//  count++;
//  }
//  }
//  return count;
// }
// console.log(countLetter("hello world", "o"));

// Q14)
// function calcCircumference(radius){
//  var circumference  = 2 * Math.PI * radius;
//  console.log("The circumference is",circumference);
 
// }

// function calcArea(radius){
//  var area = Math.PI * radius * radius;
//  console.log("The area is", area);
 
// }
// calcCircumference(10);
// calcArea(10);

// chap 38-44 start.

// Q1)
// function power(a,b){
//  var result = 1;
//  for(var i = 0; i < b; i++){
//     result = result * a;

//  console.log(result);
 
//  }
// }
// power(2,3);

// Q2)
// function isLeapYear(year) {
//   if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//     console.log(year + " is a leap year");
//   } else {
//     console.log(year + " is not a leap year");
//   }
// }
// var year = prompt("Enter any year:");

// isLeapYear(year);

// Q3)
// function calculateS(a, b, c) {
//   return (a + b + c) / 2;
// }

// function calculateArea(a, b, c) {
//   var S = calculateS(a, b, c);
//   var area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
//   console.log("The area of the triangle is " + area);
// }

// calculateArea(5, 6, 7); 

// Q4)
// function averageFunction(m1, m2, m3) {
//   return (m1 + m2 + m3) / 3;
// }

// function percentageFunction(m1, m2, m3, totalMarksPerSubject) {
//   var totalObtained = m1 + m2 + m3;
//   var totalMarks = totalMarksPerSubject * 3;
//   return (totalObtained / totalMarks) * 100;
// }

// function mainFunction(m1, m2, m3, totalMarksPerSubject) {
//   var avg = averageFunction(m1, m2, m3);
//   var percent = percentageFunction(m1, m2, m3, totalMarksPerSubject);

//   console.log("Average marks: " , avg);
//   console.log ("Percentage:" , percent,"%");
// }

// mainFunction(80, 90, 70, 100);

// Q5)
// function customIndexOf(str, char) {
//   for (var i = 0; i < str.length; i++) {
//     if (str[i] === char) {
//       return i;
//     }
//   }
//   return -1; 
// }
// console.log(customIndexOf("JavaScript", "S"));

// Q6)
// function deleteVowels(sentence) {
//   return sentence.replace(/[aeiouAEIOU]/g, "");
// }

// console.log(deleteVowels("Hello World")); 

// Q7)
// function countSuccessiveVowels(text) {
//   var count = 0;

//   for (var i = 0; i < text.length - 1; i++) {
//     switch (text[i].toLowerCase()) {
//       case "a":
//       case "e":
//       case "i":
//       case "o":
//       case "u":
//         switch (text[i + 1].toLowerCase()) {
//           case "a":
//           case "e":
//           case "i":
//           case "o":
//           case "u":
//             count++;
//             break;
//         }
//         break;
//     }
//   }

//   console.log("Number of successive vowels: " + count);
// }

// // Example call
// countSuccessiveVowels("Pleases read this application and give me gratuity");

// Q8)
// function toMeters(km) {
//   console.log("Distance in meters: " + (km * 1000));
// }

// function toFeet(km) {
//   console.log("Distance in feet: " + (km * 3280.84));
// }

// function toInches(km) {
//   console.log("Distance in inches: " + (km * 39370.1));
// }

// function toCentimeters(km) {
//   console.log("Distance in centimeters: " + (km * 100000));
// }

// // Input from user
// var km = +(prompt("Enter distance between two cities in km:"));

// // Call all functions
// toMeters(km);
// toFeet(km);
// toInches(km);
// toCentimeters(km);

// Q9)
// function calculateOvertime(hoursWorked) {
//   if (hoursWorked > 40) {
//     var overtimeHours = hoursWorked - 40; // extra hours
//     var overtimePay = overtimeHours * 12; // Rs. 12 per hour
//     console.log("Overtime Pay: Rs. " + overtimePay);
//   } else {
//     console.log("No Overtime Pay");
//   }
// }
// var hours = +(prompt("Enter total hours worked:"));
// calculateOvertime(hours);

// Q10)
// function calculateNotes(amount) {
//   var hundreds = Math.floor(amount / 100); 
//   var remainder = amount % 100;

//   var fifties = Math.floor(remainder / 50);
//   remainder = remainder % 50;

//   var tens = Math.floor(remainder / 10);

//   console.log("100 notes: " + hundreds);
//   console.log("50 notes: " + fifties);
//   console.log("10 notes: " + tens);
// }

// var amount = +(prompt("Enter amount:"));
// calculateNotes(amount);
