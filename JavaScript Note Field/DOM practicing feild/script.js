let a = document.getElementsByClassName("logo");
console.log(...a);

for (let elem of a) {
    console.log(elem.innerHTML);
    console.log(elem.innerText);
    console.log(elem.textContent);
}