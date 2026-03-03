let num1 = document.querySelector("#num1");
let num2 = document.querySelector("#num2");

let plate1 = parseFloat(Math.floor(Math.random() * 10) + 1);
let plate2 = parseFloat(Math.floor(Math.random() * 10) + 1)


num1.innerText = plate1;
num2.innerText = plate2;

let platerAddition = plate1 + plate2;



let inputBox = document.querySelector("#inputBox");

let resultBox = document.querySelector("#resultBox");

// resultBox.addEventListener('click', () => {
//     location.reload();
// })

resultBox.addEventListener('click', () => {
    let result = inputBox.value;
    if(result == platerAddition) {
        location.reload();
    }else {
        inputBox.value = "Wrong";
    };
})

// let body = document.querySelector(".display");
// body.createElement("p");