// Indempotence

// this is not predictable because always we get different things
function notGood (num) {
    return Math.random() * num;
}
notGood(5) // how many times we call this... we always get different output this makes it undpredictable

// this is not predictable because always we get different things
function good (num) {
    return Math.abs(num);
}
good(-50) // ==> always it is 50 how many times we call this
// Imperative vs Declarative
