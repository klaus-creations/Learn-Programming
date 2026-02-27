// This takes 2 arguments always whenever we call it
const multiply = ( a, b ) => a * b;

const curriedMultiplier = ( a ) => ( b ) => a * b;
const fiveMultiplier = curriedMultiplier(5);

//   After now on we can call the fiveMultiplier anytime we want since the program is not dying our program remembers number so it becomes five multiplier
const a = fiveMultiplier(10);
const b = fiveMultiplier(20);
// so this above one called curryinh
