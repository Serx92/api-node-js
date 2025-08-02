//create array of numbers
let userIdArrayEmpty:number [] = []; //empty
let userIdArrayNotEmpty:number [] = [11, 0, 77]; //not empty

//get value by array
console.log(' first element ' + userIdArrayNotEmpty[0]); //first element
console.log(' second element ' + userIdArrayNotEmpty[1]); //second element

//get length
console.log(' length ' + userIdArrayNotEmpty.length);

//add a new value
userIdArrayNotEmpty.push(88);
console.log(' new element ' + userIdArrayNotEmpty[3])//get by index

//get length
console.log(' length ' + userIdArrayNotEmpty.length);

//reassign value
userIdArrayNotEmpty[3] = 99;
console.log(' updated element ' + userIdArrayNotEmpty[3])//get by index
console.log(' whole array ' + userIdArrayNotEmpty)//get by index


//implementing the loop
let loopIterationIndex
for( loopIterationIndex = 0; loopIterationIndex < userIdArrayEmpty.length; loopIterationIndex++  ) {
    //output the content of each in iterations
    console.log('index ' + loopIterationIndex);
    console.log('value of array by index ' + userIdArrayNotEmpty[loopIterationIndex]); //we specify
}