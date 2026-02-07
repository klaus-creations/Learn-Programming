const promisify = (item, delay) => {
    return new Promise (resolve => {
        setTimeout( () => resolve (item), delay )
    })
}

const a = () => promisify("a", 1000);
const b = () => promisify("b", 2000);
const c = () => promisify("c", 3000);

async function parallel () {
    const promises = [a(), b(), c()];
    // this returns after all the promises are awaited successfully
    const [a1, a2, a3] = await Promise.all(promises);
    return `Parallel is done ${a1}, ${a2}, ${a3}`
}

async function race () {
    const promises = [a(), b(), c()];
    // this one just resolves the one wich resolves first or faster the other will be undefined
    const a1 = await Promise.race(promises);
    return `Race is done ${a1}`
}

async function sequential () {
    // this stops returning from the function but it goes by order for each
    const a1 = await a();
    const a2 = await b();
    const a3 = await c();
    return `Sequence is done ${a1}, ${a2}, ${a3}`
}


parallel().then(console.log);
race().then(console.log);
