//Create an array with three integers.
const Array1 : number[] = [1, 2, 4];
console.log(Array1);
console.log('Length of array is ' + Array1.length);

//Create an array with two strings.
const Array2 : string[] = ["Sergei", "Artjom"];
Array2.push("Vladimir");
console.log(Array2);

console.log('StringArrayTwo.length is ' + Array2.length);

//Create an array with three strings.
const Array3 : string[] = ["Sergei", "Vladimir", "Artjom"];
Array3.pop();
console.log(Array3);
console.log('StringArrayThree.length is ' + Array3.length);

//Create an empty array of numbers.
const emptyArray : number[] = [];
emptyArray.push(8);
console.log("After adding 8, length of array:", emptyArray.length);
emptyArray.push(5);
console.log("After adding 5, length of array:", emptyArray.length);
console.log(emptyArray);

//Create an array of five numbers and print each element
const fiveNumberArray : number[] = [5, 4, 3, 2, 1];
console.log(fiveNumberArray);
for (let i = 0; i < fiveNumberArray.length; i++) {
    console.log(fiveNumberArray[i]);
}

//Create an array of five numbers and calculate sum.
let sum = 0;
for (let i = 0; i < fiveNumberArray.length; i++) {
    sum = sum + fiveNumberArray[i];
}
console.log("Sum of all in an array is " + sum);

//Create a new array where each element equals original * 2.
const ArrayOriginal : number[] = [1, 2, 3];
const newArray : number[] = [];
for (let i = 0; i < ArrayOriginal.length; i++) {
    newArray.push(ArrayOriginal[i] * 2);
}
console.log("New Array is ");
console.log(newArray);

//Print elements of array in reverse order.
const originalArrayNum : number[] = [1, 7, 36];
for (let i = originalArrayNum.length - 1; i >= 0; i--) {
    console.log(originalArrayNum[i]);
}

//Find max number in array
const arrayNumbers : number[] = [9, 7, 5];
let firstElement = arrayNumbers[0];
for (let i = 0; i < arrayNumbers.length; i++) {
    if (firstElement < arrayNumbers[i]) {
        firstElement = arrayNumbers[i];
    }
}
console.log("Greatest number is " + firstElement);

//Find min number in array
const numberOfArrays : number[] = [5, 3, 1];
let minElement = numberOfArrays[0];
for (let i = 0; i < numberOfArrays.length; i++) {
    if (minElement > numberOfArrays[i]) {
        minElement = numberOfArrays[i];
    }
}
console.log("Smallest number is " + minElement);

//Count even numbers in array
const arrayOne : number[] = [9, 8, 7, 6, 5, 4, 3];
let count : number = 0;
for (let i = 0; i < arrayOne.length; i++) {
    if (arrayOne[i] % 2 == 0) {
        count++;
    }
}
console.log("Number of even numbers in the array is " + count);

//Create new array from positive numbers
const arrayTwo : number[] = [9, 8, -5, -9, 37, 66];
const emptyArrayTwo : number[] = [];
for (let i = 0; i < arrayTwo.length; i++) {
    if (arrayTwo[i] > 0) {
        emptyArrayTwo.push(arrayTwo[i]);
    }
}
console.log("Positive numbers from the array are ", emptyArrayTwo);