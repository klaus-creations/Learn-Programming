const promise = new Promise((resolve, reject) => {
    const CONDITION = true;

    if ( CONDITION ) {
        resolve("It is working");
    } else {
        reject("Not Working");
    }

});

promise
    .then((result) => result + " absolutely")
    .then((result2) => console.log(result2));
