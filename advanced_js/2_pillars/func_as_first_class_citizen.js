// Functions in javascript are first class citizens which means we can apply anything that we apply to other primitive data types (mostly)

// 1, We can assign them to a variable or properties of an object
// assigning variable
const func_var = function () { return 0; }

// assigning to property
const obj  = {
    // this becomes method for the obj - Object
    func_val: () => {
        return 0;
    }
}
// --------------------------------------------

// 2, We can pass other function as an argument
const func1 = function (func) {
    func();
}

const func2 = function () {
    return "From function 2";
}
func1(func2);


// 3, We can return the function as a value
const func = function () {
    return function () {
        return "value returned from the function inside the function"
    }
}
// this returns the value returned from the function inside the other function this can be go deep down as much as we want
func()();


// THIS WHOLE ABOVE THINGS CAN MAKE JAVASCRIPT TO IMPLEMENT THE FUNCTIONAL PROGRAMMING THING
//

// NOTE: dont initialize the function inside the loop just call them inside the loop

// this is bad
for (let i = 0; i < 10; i++) {
    function some() {
        console.log("dont do this");
    }
    some();
}
// this is good
function some() {
        console.log("do this instead");
}
for (let i = 0; i < 10; i++) {

    some();
}
