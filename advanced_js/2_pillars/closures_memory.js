// Memory Efficient
//
// Old fashion by using the same thing
const heavyFunc = function (index) {
    // Some huge Database or something like array which keeps alot of memory
    const arr  = new Array(10000).fill(10);
    console.log("Created");
    return arr[index]
}
heavyFunc(200);
heavyFunc(200);
heavyFunc(200);


// Using Closures
const heavyFunc2 = function () {
    // Some huge Database or something like array which keeps alot of memory
    const arr  = new Array(10000).fill(10);
    console.log("Created in closure");
    return function (index) {
        return arr[index]
    }
}

const firstHeavyFunc2 = heavyFunc2();
firstHeavyFunc2(200);
firstHeavyFunc2(200);
firstHeavyFunc2(200);
