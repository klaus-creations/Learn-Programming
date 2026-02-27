// const promise: Promise<string> = new Promise (res => res("Hello World"));
// promise.then(data => console.log(data.split("").forEach(el => console.log(el))));
const promise: Promise<string> = new Promise(function (resolve, reject) {
  setTimeout(() => resolve("Hello World"), 2000);
});

promise.then((data) => console.log(data));

const merge = function <T extends object, U extends object>(obj1: T, obj2: U) {
  return Object.assign(obj1, obj2);
};

console.log("Users is the best thing in the world");
