// There are 4 ways to invoke the function
// Functions Are First Class Citizens

// 1
const one = function () {
    return 1;
}
one();

// 2
const obj = {
    two() {
        return 2;
    }
}
obj.two();


// 3
const three = function() {
    return 3;
}
three.call();
three.apply();
const three_bind = three.bind();
console.log(three_bind());

// 4
const four = new Function("return 4");
console.log(four());

