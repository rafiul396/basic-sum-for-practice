// let personNames = new Array('Rafiul', 'Ratul', 'Arosh');
// console.log(personNames);

// let persons = ["Rafiul", "Ratul", "Arosh", "Kushum"];
// console.log(persons + ",forEach");

// let myForEachArr = persons.forEach((a, b, c) => {
//     // console.log(a);
//     // console.log(b);
//     // console.log(c);
//     // console.log(a, b, c);
// });

// console.log(myForEachArr);

// console.log('Map');

// let myMapArr = persons.map((a, b, c) => {
//     // console.log(a);
//     // console.log(b);
//     // console.log(c);
//     console.log(`${a} ${b}`);
//     return (`${a} ${b} ${c}`);
// })

// console.log(myMapArr);

// // let fruits = "Pinaapple";
// for (let ind of persons){
//     console.log(ind);
// }

// for (let inde in persons) {
//     console.log(inde);
// }



let arr = ["Rafiul", "Khan", "Telisamad", "Raju", "Lokesh", "Hari"];

// console.log(arr);

// arr.push("Manohar");
// let copyArr = [...new Set(arr)];

// console.log(copyArr);


// console.log(arr);

// console.log(copyArr);

// ====toString() & join() both are convert a array to string==========================================

// let joinArr = arr.join(" - ");
// console.log(joinArr);
// console.log(typeof joinArr);

// let toStringArr = arr.toString();
// console.log(toStringArr);
// console.log(typeof toStringArr);
// console.log(arr);
// arr.copyWithin(3, 0);
// console.log(arr);


const myArr = [[1,2],[3,4],[5,6]];

// console.log(myArr);
// console.log(typeof myArr);

// console.log(myArr.flat());
// console.log(typeof (myArr.flat()))

// console.log(typeof {fName : 'rafiul'} == typeof (myArr.flat()));

// console.log(Array.isArray(myArr.flat()));


// let findLokesh = arr.lastIndexOf('Lokesh');

// let splicedThisArr = arr.toSpliced(findLokesh, 1);
// console.log(splicedThisArr);
// console.log(arr);


// let findEch = arr.forEach((value, index, array) => {
//     return (value , index , array);
// });

// let findMap = arr.map((value, index, array) => {
//     return (array);
// });

// // console.log(findEch);
// console.log(findMap);


let useReduce = [320, 20, 51, 560, 74, 430, 100];

let sum = useReduce.reduce((acc, value, index, array) => {
    console.log(typeof index)
}, 0);

console.log(sum);