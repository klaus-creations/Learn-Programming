// const promise: Promise<string> = new Promise (res => res("Hello World"));
// promise.then(data => console.log(data.split("").forEach(el => console.log(el))));
var promise = new Promise(function (resolve, reject) {
    setTimeout(function () { return resolve("Hello World"); }, 2000);
});
promise.then(function (data) { return console.log(data); });
var merge = function (obj1, obj2) {
    return Object.assign(obj1, obj2);
};
