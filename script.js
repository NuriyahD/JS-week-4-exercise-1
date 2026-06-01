// Multiply
function multiply(num1,num2,num3){
    if (typeof num1 != "number" || typeof num2 != "number" || typeof num3 != "number"){
        throw new Error ("All arguments must be numbers");
    }
    if (num1===num2 || num1===num3 || num2===num3){
        throw new Error ("The arguments must be different numbers");
    }
    const product = num1*num2*num3;
    console.log(product);
}

// Example
multiply(12,5,9)

// Time converter
function convertToSeconds(minutes){
    if (typeof minutes != "number")
        throw new Error ("Please use a number")
    const seconds = minutes*60;
    return seconds;
}

// Example
console.log(convertToSeconds(12))

// Temperature converter
function fahrenheitToCelsius(fahrenheit){
    if (typeof fahrenheit != "number")
        throw new Error ("Please use a number")
    const celsius = (fahrenheit - 32)*5/9;
    return celsius;
}

// Example
console.log(fahrenheitToCelsius(100))

// Reverse order of letters in string
function reverseString(str) {
    if (typeof str != "string")
        throw new Error ("Please use a string")
    const reverse = str.split('').reverse().join('');
    return reverse;
}

// Example
console.log(reverseString("Gryphon"))

// Count vowels in string
function countVowels(str){
    if (typeof str != "string")
        throw new Error ("Please use a string")
    return (str.match(/[aeiou]/gi)||[]).length;
}

// Example
console.log(countVowels("Polyphemus"))

// Check for prime number
function isPrime(num){
    if (typeof num != "number")
        throw new Error ("Please use a number")
    if (!Number.isInteger(num) || num < 2){
        return false;
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true
}

// Examples
console.log(isPrime(25))
console.log(isPrime(9))
console.log(isPrime(29))
console.log(isPrime(101))