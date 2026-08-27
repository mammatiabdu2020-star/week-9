// Question 1
function myFirst() {
    console.log("Hello");
}
myFirst();

// question 2
function mySecond() {
    console.log("Abdu");
}
mySecond();

// Question 3
function myThird() {
    console.log("mySecond");
}
myThird();

// Question 4 
 function myFourth(array) {
    console.log(array[0]); // The function extracts the first item
}
const myArray = [1, 3, 5, 7];
// Pass the whole array variable name here
myFourth(myArray); 

// Question 5
function myFifth(numbersArray) {
    console.log(numbersArray[0] + numbersArray[1]);
}
const myNumbers = [5,10];
myFifth(myNumbers);
 
// Question 6
// Write a function that takes an integer minutes 
// and converts it to seconds

/**** Minute to second converter *****/
  //   Write a function that takes an integer minutes and converts it to seconds.
  //   Example:
  //   minuteToSecondConverter(2) ➞ 12
  //   minuteToSecondConverter(3) ➞ 180
  //   minuteToSecondConverter(4) ➞ 240
 //    minuteToSecondConverter(4) ➞ 240

  // Solution

  // Pseudo code
  // - Declare a function name calls minuteToSecondConverter
  // - The function takes a parameter and an argument
  // - the provided minute is a valid number greater than 0
  // - If  enters a string return "You entered a string. Please enter a positive number"
  // - If yes, multiply that number with 60 and return the product

  function minuteToSecondConverter(minutes) {
    if (typeof minutes !== "number") {
      return "You entered a string. Please enter a postive number";
    } else if (minutes < 0) {
      return "You entered a negative number. Please enter a positive number";
    } else {
      return minutes * 60;
    }
  }
  var converted = minuteToSecondConverter(15);
  console.log(converted);

// Question 7:- Create a function that takes a number as a parameter,
//  increments the number by +1 and returns the result. 
// 
// incrementNumber(2) ➞ 3
// incrementNumber(-5) ➞ -4
// incrementNumber(0) ➞ 1 

// Pseudo code
// Declare a function named incrementNumber.
// The function takes a parameter name incrementNumber.
// Check if the input is a valid number greater than 0.
// If the input is a string or not a number,"You entered a string.
//  Please enter a positive number"
// return an error message.
// If it is a valid number, add 1 to it.
// Return the final incremented product.

function incrementNumber(number) {
  // Step 1: Check if the input type is not a number
  if (typeof number !== "number" || isNaN(number)) {
    return "Invalid input. Please enter a valid number.";
  } 
  // Step 2: Increment by 1 and return the result
  else {
    return number + 1;
  }
}
var result1 = incrementNumber(10);
console.log(result1); 

// Question 8:- Write a function that takes the base and 
// height of a triangle and returns its area.


/**** Area of a triangle *****/
  //   Write a function that takes the base and height of a triangle and return its area.
  //     - The area of a triangle is: (base * height) / 2

  //     Examples
  //       triArea(6, 2) ➞ 6
  //       triArea(7, 4) ➞ 14
  //       triArea(8, 5) ➞ 20
  //       triArea(10, 10) ➞ 50
  //     - Check if the provided base and height values are valid numbers
  //       if (typeof base !== "number" || typeof height !== "number") {
  //         return "Please enter a number value";
  //       }
  //     - Multiply the base with the height and divide the result by 2. Then return the result
  //       const result = (base * height) / 2
  //       return

  //  Write the pseudo code line by lin
  // Check if the provided base and height values are valid numbers
  // Multiply the base with the height and divide the result by 2. Then return the result

// Translate pseudocode to JavaScript
function calculateTriangleArea(base, height) {
    // Steps 3 & 4: Multiply base by height and divide by 2
    const area = (base * height) / 2;
    
    // Step 5: Return the calculated area
    return area; 
}
const result = calculateTriangleArea(10, 5);
console.log(result); // Output: 25

// Question 9:- Create a function that returns the total number of legs of all the animals.
//  In this challenge, a farmer is asking you to tell him how many legs can be counted among all his animals. 
// The farmer breeds three species (chickens = 2 legs, cows =, 4 legs, pigs = 4 legs). 
// Remember: the farmer wants to know the total number of legs and not the total number of animals


//JavaScript Pseudo-code
// Define a function named countAnimalsLegs.
// Pass three parameters: chickens, cows, pigs.
// Multiply the chickens count by 2, cows count by 4 and pigs count by 4.
// Add all three results together.
// Return the total sum.

// Translate pseudocode to JavaScript
function  countAnimalsLegs(chickens, cows, pigs) {
    // Multiply each animal by its number of legs
   if(typeof !== "number" || numbers > 0)
    let chickenLegs = chickens * 2;
    let cowLegs = cows * 4;
    let pigLegs = pigs * 4;
    
    // Return the total sum of all legs
    return chickenLegs + cowLegs + pigLegs;
}
let totalLegs = countAnimalsLegs(2, 5, 7); 
// (2*2) + (3*4) + (5*4) = 4 + 12 + 20 = 36
console.log(totalLegs); // Output: 36

// Question 10:- Create a function that takes an array 
// containing only TWO numbers as a parameter and returns 
// a value that is 3 times the first element of the array.

//  Pseudo-code:-
// Define a function named tripleFirstElement.
// Pass one parameter named numberArray.
// Access the first element of the array using index 0 (numberArray[0]).
// Multiply that first element by 3.
// Return the calculated product.

// Translate it in to JavaScript codes
function tripleFirstElement(numberArray) {
    if(!Array.isArray(isArray) || arr.length !==2) {
        return "input must be an array two number";
    }
    if(typeof arr[0] !== "number" || typeof arr[1] !== "number") {
        return "input must be number";
    }
    return arr[0]*3;
} 
console.log(tripleFirstElement([3,10]));

// --- Questions on Conditional statements and - practice exercise
// Question 11:- ● Create a function that returns true when num1 is equal to num2; 
// otherwise return false


// Pseudo-code
// Define a function named isEqual.
// Pass two parameters named num1 and num2.
// Compare if num1 is strictly equal to num2 using the === operator.
// Return true if they match.
// Return false if they do not match.

// Translate to JavaScript codes
function isEqual(num1, num2) {
    if(typeof !== "number" || number > 0) {
        return "invalid"
    }
    // Check if num1 is equal to num2
    if (num1 === num2) {
        return true;
    } else {
        return false;
    }
}
console.log(isEqual(4, 4));   
console.log(isEqual(4, 7)); 

// Question 12:- Create a function that takes an integer and returns true 
// if it's divisible by 100, otherwise return false.

// Pseudo-code:- 
// Define a function named isDivisibleBy100.
// Pass one parameter named number.
// Calculate the remainder using the modulo operator (number % 100).
// Check if that remainder is exactly equal to 0.
// Return true if the remainder is 0 (it is divisible).
// Return false if the remainder is not 0 (it is not divisible).

// Translate to JavaScript Code 
function isDivisibleBy100(number) {
    // If a number divided by 100 leaves 0 remainder, it is divisible
    if (number % 100 === 0) {
        return true;
    } else {
        return false;
    }
}
console.log(isDivisibleBy100(500)); 
// Question 13:- Create a function that takes a number as an argument 
// and returns "even" for even numbers and "odd" for odd numbers.
// Pseudo-code:- Define a function named checkEvenOrOdd.
// Pass one parameter named number.
// Calculate the remainder when dividing the number by 2 using the modulo operator (number % 2).
// Check if that remainder is exactly equal to 0.
// Return the string "even" if the remainder is 0.
// Return the string "odd" if the remainder is not 0.

// Translate to JavaScript
function checkEvenOrOdd(number) 
if(number.isNaN(num1)) {
    return "it is not a number";
}
    // If a number divided by 2 leaves 0 remainder, it is an even number
    if (number % 2 === 0) {
        return "even";
    } else {
        return "odd";
    }
console.log(checkEvenOrOdd(10)); 
console.log(checkEvenOrOdd(7));
if(number.isNaN(num1)) {
    return "it is not a number";
}

// Question 14:- 
//  Pseudo-code
// Define a function named assignGrade.
// Pass one parameter named score.
// Check if the score is greater than 100 OR less than 0. 
// If yes, return "Invalid score".
// Check if the score is greater than or equal to 90 AND less than or equal to 100. 
// If yes, return "Grade A".
// Check if the score is greater than or equal to 80 AND less than or equal to 89.
//  If yes, return "Grade B".
// Else, for any remaining valid score below 80, return "Grade C".

// Translate to JavaScript code
function assignGrade(score) {
    // Check for invalid scores first (above 100 or below 0)
    if (score > 100 || score < 0) {
        return "Invalid score";
    } 
    // Check for Grade A (90 to 100 included)
    else if (score >= 90 && score <= 100) {
        return "Grade A";
    } 
    // Check for Grade B (80 to 89 included)
    else if (score >= 80 && score <= 89) {
        return "Grade B";
    } 
    // Any other remaining score (0 to 79) gets Grade C
    else {
        return "Grade C";
    }
}
console.log(assignGrade(105)); // Output: "Invalid score"
console.log(assignGrade(-5));  // Output: "Invalid score"
console.log(assignGrade(95));  // Output: "Grade A"
console.log(assignGrade(82));  // Output: "Grade B"
console.log(assignGrade(75));  // Output: "Grade C"

// 
// 
function assignGrade(score) {
    switch (true) {
        case (score > 100 || score < 0):
            return "Invalid score";
        case (score >= 90 && score <= 100):
            return "Grade A";
        case (score >= 80 && score <= 89):
            return "Grade B";
        case (score >= 0 && score <= 79):
            return "Grade C";
        default:
            return "Invalid score";
    }
}
  
console.log(assignGrade(105)); // Output: "Invalid score"
console.log(assignGrade(-5));  // Output: "Invalid score"
console.log(assignGrade(95));  // Output: "Grade A"
console.log(assignGrade(82));  // Output: "Grade B"
console.log(assignGrade(75));  // Output: "Grade C"



