const multiplyBy3 = n => n * 3;
const makePositive = n => Math.abs(n);

// Left To Right
const compose = function (f, g) {
    return function (data) {
        return f(g(data));
    }
}

// Right to Left
const pipe = function (f, g) {
    return function (data) {
        return g(f(data));
    }
}

const multiplyBy3AndMakePositive = compose(multiplyBy3, makePositive);
console.log(multiplyBy3AndMakePositive(-50))

// In general in compose and pipe
// compose(fn1, fn2, fn3)(data) so in here fn1(fn2(fn3(data)))
// compose(fn1, fn2, fn3)(data) so in here fn3(fn2(fnq(data)))


// ARITY = THE NUMBERS ARGUMENTS FUNCTION CHECKS
