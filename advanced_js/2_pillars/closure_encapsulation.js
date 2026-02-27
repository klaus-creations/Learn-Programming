const arr = [1, 2, 3, 4];

for (var i = 0; i < arr.length; i++) {
    (function(index){
        setTimeout(function () {
            console.log("I am at index " + index)
        }, 1000)
    })(i)
}
