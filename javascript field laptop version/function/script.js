var result = (function (a, b) {
    console.log(a + b);
})(4, 4);

console.log(result);


var outPut = function add(a, b) {
    console.log(a + b);
    return a + b;
    
};

outPut(1, 1);