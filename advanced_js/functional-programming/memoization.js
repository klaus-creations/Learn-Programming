// Storing somewhere for fast that things which takes long time instead of getting the same long time everytime we call it we can acces them fron our cache

cache = {};

const addTo80 = function ( n ) {
    if ( n in cache ) {
        return cache[n]
    } else {
        console.log("long running task");
        cache[n] = n + 80
        return cache[n]
    }
}

console.log(addTo80(5))
console.log(addTo80(5))
console.log(addTo80(5))
console.log(addTo80(6))

// this above one is good but in functional programming we should store our cache inside the function because we should keep our data inside the cache but our problem we get reset everytime we call the function so in this case we use closures for this one

const addTo80v2 = function() {
    const cache2 = {};
    return function ( n ) {
        if ( n in cache2 ) {
            return cache2[n]
        } else {
            console.log("long running task");
            cache2[n] = n + 80
            return cache2[n]
        }

    }
}
console.log("***************** Version 2 *******************");
const cachedAdd = addTo80v2();
console.log(cachedAdd(5))
console.log(cachedAdd(5))
console.log(cachedAdd(5))
console.log(cachedAdd(5))


