var num1;
var num2;
var namePlate1;
var result;

while(namePlate1 == result) {

num1 = Math.floor(Math.random() * 101);

num2 = Math.floor(Math.random() * 101);

namePlate1 = parseInt(prompt(num1 + " + " + num2));
result = num1 + num2;

document.getElementById('nums').innerHTML = num1;
document.getElementById('nums1').innerHTML = num2;


if(namePlate1 == result) {

    document.getElementById("resultBox").innerHTML = ("Correct" + " = " + result);
}else {
    document.getElementById("resultBox").innerHTML = ("Incorrect" + " = Correct answer is " + result);
};
}