const promise = new Promise((resolve, reject) => {
    const CONDITION = true;

    if ( CONDITION ) {
        resolve("It is working");
    } else {
        reject("Not Working");
    }

});

// we can link this chain using .then until we want it by returning from it if something happens in the chain like some Error we catch and can console log it but the catch only catch if it just get errors on the chains before it
promise
    .then((result) => {
        throw new Error ("Example Error");
        return result + " absolutely"
    })
    .then((result2) => console.log(result2))
    .catch(err => console.log(err));

// THe other big benefit of Promises is we can call multiple long waiting tasks at once after everythin is finished

const promise2 = new Promise( (resolve, reject) => {
    // this resolves the promises after 1000ms
    setTimeout(resolve, 1000, "HII 1");
})

const promise3 = new Promise( (resolve, reject) => {
    // this resolves the promises after 1000ms
    setTimeout(resolve, 2000, "HII 2");
})


const promise4 = new Promise( (resolve, reject) => {
    // this resolves the promises after 1000ms
    setTimeout(resolve, 3000, "HII 4");
})

// Resolving all promises at once
Promise.all([promise2, promise3, promise4])
    .then( (vals) => console.log(vals));
// We get all the values as an array with the order we put in the Promise.All() so we get after all finished which isafter the one which has 3000ms has finished


// PROMISE.ALL WITH SOME URLS

const api_urls = [
    "https://www.someapi.com/profile",
    "https://www.someapi.com/posts",
    "https://www.someapi.com/notifications",
]

const promise_api_lists = api_urls.map( function (el) {
    // the following returns an array of promises created by fetch
    return fetch(el);
})

Promise.all(promise_api_lists)
    .then(response => response.json)
    .then(data => console.log(data));
