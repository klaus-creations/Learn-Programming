// FUNCTIONAL PROGRAMMING
// Functional Programming is all about separation of concern
// Concept is related pure-functions


// NO SIDEEFFECT functions
// Eveyrthing in the function when not affect the outside world which means for example if we have some array outside the function and if we change or mutate inside the function this means it has sideeffect

// SideEffect functions
const arr = [ 1, 2, 3 ];
const sideEff1 = function () {
    // this updates an arr outside of the function
    arr.pop();
}
// even the following has sideeffect
const a = function () {
    // we are calling something outside of the function so this is sideeffect
    console.log("Hello World");
}

// Referential transparency
function y (num1, num2) {
    return num1 + num2;
}

function x (num) {
    return num * 2
}

x(y(3, 4)) // ==> 14
x(7) // ==> 14
