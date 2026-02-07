// Async Await is a new syntax that makes reading and writing promise related codes in a very beautiful way which is that instead of continously writing .then function we cam just make the function async and inside it we can await for any promises
const promise = new Promise (resolve => {
    resolve("Hello World");
})

const display = async function () {
    // this is just promise.then ( res => console.log(res) )
    const result = await promise;
    console.log(result);
}

display();


const api_urls = [
    "https://www.someapi.com/profile",
    "https://www.someapi.com/posts",
    "https://www.someapi.com/notifications",
]

const promise_api_lists = api_urls.map( function (el) {
    // the following returns an array of promises created by fetch
    const response = fetch(el).then( res => res.json());
    return response;
})

const fetchData = async function () {
    const data= await Promise.all(promise_api_lists);
    return data; // this is an array of responses
}

// FOR AWAIT AWAITING BY LOOPING OVER THE PROMISES
const fetchData2 = async function () {
    const promise_arr = api_urls.map (el => fetch(el));
    for await (let request of promise_arr) {
        const data = await request.json();
        console.log(data);
    }
}


// .allSettled features
const promise1 = new Promise ((resolve, reject) => setTimeout(resolve, 2000, "happy"));
const promise2 = new Promise ((resolve, reject) => setTimeout(reject, 2000, "sad"));


// the main  bad thing with this code we only get the response if all the responses get resolved but if one of the promise rejected we cant get the data
Promise.all([promise1, promise2]).then(data => console.log(data));

// but with this one... doesnt matter if rejected or resolved we willan array of responses saying for each response either with object of saying status rejected and resolved after also value..
Promise.allSettled([promise1, promise2]).then(data => console.log(data));
