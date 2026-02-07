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
