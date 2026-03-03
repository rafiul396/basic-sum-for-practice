// 1. Write a JavaScript function to check whether an `input` is an array or not.

// let arrayChecker1 = ((input) => {
//     if(Array.isArray(input)) {
//         return true;
//     }
//     return false;
// });

// let arrayChecker2 = ((input) => {
//     if(input instanceof Array) {
//         return true;
//     }
//     return false;
// });


// console.log(arrayChecker2([1, 3]));


let num = [1,2,3,4,5,6,6,7,8,9,10];
let bigFind = num.find((curElem) => curElem > 5);
console.log(bigFind);

