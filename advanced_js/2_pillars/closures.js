// Closures ==> functions + Lexical Scope

function a () {
    let gran = 'gran';
    return function b() {
        let father = 'father'
        return function c () {
            let son = 'son'
            // In here this function gets the value of the above ones due to the scoping functionality of the js and the value of the closures so it was stored in the closure box
            return ` ${gran} > ${father} ${son} `
        }
    }
}

// Closures holds the vallue for us.. because it first check if the variables are being used in some function under it based on that... it stores it the value for inifinity in the closure box..

// also the paramaters are the variables which stores on the heap
const func1 = (param1) => (param2) => (param3) => console.log(`${param1} ${param2} ${param3}`)


function callMeMaybe() {
    setTimeout(function() {
        console.log(call)
    }, 4000)

    var call = "Hello World";
}
callMeMaybe();
