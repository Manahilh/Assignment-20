// 1. Display current date & time
function showDateTime() {
    var now = new Date();
    document.write("Current Date & Time: " + now + "<br><br>");
}
showDateTime();

// 2. Greet user using full name
function greetUser(firstName, lastName) {
    var fullName = firstName + " " + lastName;
    alert("Hello " + fullName + "! Welcome.");
}
greetUser("Manahil", "Hussain");

// 3. Add two numbers (user input)
function addNumbers() {
    var num1 = parseInt(prompt("Enter first number:"));
    var num2 = parseInt(prompt("Enter second number:"));
    return num1 + num2;
}
alert("Sum is: " + addNumbers());


// 4. Calculator function
function calculator(num1, num2, operator) {
    var result;

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        result = num1 / num2;
    } else {
        result = "Invalid operator";
    }

    return result;
}
alert("Calculator Result: " + calculator(10, 5, "+"));

// 5. Function that squares a number
function square(num) {
    return num * num;
}
alert("Square is: " + square(4));

// 6. Function to compute factorial
function factorial(num) {
    var fact = 1;
    for (var i = 1; i <= num; i++) {
        fact = fact * i;
    }
    return fact;
}
alert("Factorial is: " + factorial(5));


// 7. Display counting (start to end)
function showCounting(start, end) {
    for (var i = start; i <= end; i++) {
        document.write(i + " ");
    }
    document.write("<br><br>");
}
showCounting(1, 10);

// 8. Calculate Hypotenuse
function calculateHypotenuse(base, perpendicular) {

    function calculateSquare(x) {
        return x * x;
    }

    var hypotenuseSquared =
        calculateSquare(base) + calculateSquare(perpendicular);

    return Math.sqrt(hypotenuseSquared);
}
alert("Hypotenuse is: " + calculateHypotenuse(3, 4));

// 9. Area of rectangle
function rectangleArea(width, height) {
    return width * height;
}
alert("Rectangle Area is: " + rectangleArea(8, 6));

// 10. Convert string to Palindrome
function isPalindrome(str) {
    var reversed = str.split("").reverse().join("");
    return str === reversed;
}
alert("Is Palindrome: " + isPalindrome("madam"));

// 11. Convert first letter of each word to Upper Case
function titleCase(str) {
    var words = str.toLowerCase().split(" ");
    var result = [];

    for (var i = 0; i < words.length; i++) {
        result.push(words[i][0].toUpperCase() + words[i].slice(1));
    }
    return result.join(" ");
}
alert(titleCase("the quick brown fox"));


// 12. Find the longest word
function longestWord(str) {
    var words = str.split(" ");
    var longest = "";

    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}
alert(longestWord("Web Development Tutorial"));

// 13. Count occurrences of a letter
function countLetter(str, letter) {
    var count = 0;

    for (var i = 0; i < str.length; i++) {
        if (str[i].toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}
alert(countLetter("JSResourceS.com", "o"));

// 14. The Geometrizer (Circle)
function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    document.write("The circumference is " + circumference.toFixed(2) + "<br>");
}

function calcArea(radius) {
    var area = Math.PI * radius * radius;
    document.write("The area is " + area.toFixed(2));
}
calcCircumference(5);
calcArea(5);
