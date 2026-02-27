// HIGHER ORDER FUNCTIONS
// Higher Order functions are function which can take functiion as and argument or can return function

// 1, SIMPLE FUNCTIONS --> function() => without any arguments
function getKlausLogin () {
    // may be some backend logic in here
    return "Adam logged in"
}

function getStefenLogin () {
    // may be some backend logic in here
    return "Stefan logged in"
}
// this makes us to repeat our self for each one which violates dry princeiple




// 2, PARAMETER FUNCTIONS
function getStefenLogin (user) {
    // may be some backend logic in here
    return `${user} Logged in`
}

// 3, HIGHER ORDER FUNCTIONS
const people = [
    {
        name: "Niklaus",
        role: "admin"
    },
    {
        name: "Damon",
        role: "user"
    }
]

const authenticate = function (role) {
    if (role == "admin") {
        // some backend logic if exists
        return true;
    } else if ( role == "user" ) {
        // some backend logic if exists too
        return true
    } else {
        return false;
    }
}

const message = function ( name ) {
    return ` ${ name } has logged in successfully`
}

const login = function (person, fn1, fn2) {
    if (fn1(person.role)) {
        return fn2(person.name)
    }

    return "Please good value to it"
}

for (let i = 0; i < people.length; i++) {
    console.log( login(people[i], authenticate, message));
}


// EXERCICE

const MultiplyBy = function (multiplier) {
    return function (number) {
        return multiplier *  number;
    }
}

const multiplyNy10 = MultiplyBy(10);
const multiplyNy20 = MultiplyBy(20);


