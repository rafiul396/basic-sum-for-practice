// var multi = 1;

// while (multi <= 10){
//     console.log(5 * multi);
//     multi++;
// }

// console.log("for");

// for (var i = 1; i <= 10; i++){
//     console.log(5 * i);
// }

// var ii = 1;

// console.log("doWhile");

// do{
//     console.log(5 * ii);
//     ii++;
// }while (ii <= 10)

// var result;
// var userInput;

// do{
//     var num1 = Math.floor(Math.random() * 31);
//     var num2 = Math.floor(Math.random() * 31);
//     userInput = prompt(num1 + " + " + num2);
//     result = num1 + num2;
// }while (userInput == result);

// document.getElementById('overBox').innerHTML = "Game Over";

// loop 1:
// 55555
// 4444
// 333
// 22
// 1

// for(var i = 5; i >= 1; i--){
//     var store = "";
//     for(var ii = 1; ii <= i; ii++){
//         store += i;
//     }
//     console.log(store);
// }

// loop 2:
// 1
// 22
// 333
// 4444
// 55555

// for(let i = 1; i <= 5; i++) {
//     let store = "";
//     for(let ii = 1; ii <= i; ii++) {
//         store += i;
//     }
//     console.log(store);
// }

// loop 3:
// 1
// 12
// 123
// 1234
// 12345

// for(let i = 1; i <= 5; i++) {
//     let store = "";
//     for(let ii = 1; ii <= i; ii++) {
//         store += ii;
//     }
//     console.log(store);
// }

// loop 3:
// 54321
// 4321
// 321
// 21
// 1

// for(let i = 1; i <= 5; i++) {
//     let store = "";
//     for(let ii = 5; ii >= i; ii--) {
//         store += ii;
//     }
//     console.log(store);
// }

// loop 4:
// 12345
// 1234
// 123
// 12
// 1

// for(let i = 5; i >= 1; i--) {
//     let store = "";
//     for(let ii = 1; ii <= i; ii++) {
//         store += ii;
//     }
//     console.log(store);
// }



let prices = [200, 300, 150, 550,50];

var total = 0;
for(let i = 0; i < prices.length; i++) {
    total += prices[i];
}
console.log(total);
