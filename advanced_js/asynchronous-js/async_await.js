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
