// NEW binding this
function Person (name, age) {
    this.name = name;
    this.age = age;
}

// so by this the above this pointing the object created by the constuctore function in this case per1 so
const per1 = new Person("Klaus", 1240);

// IMPLICIT BINDING
const person = {
    name: "Klaus",
    age: 1240,
    hi() {
      // inside the method this keyword pointing to the properties and methods inside the object
      console.log(this.name)
    }
}

// EXPLICIT BINDING
const person2 = {
    name: "Klaus",
    age: 1240,
    hi: function() {
      // after we explicitely bind to the window object now this method is just point to the global window object
      console.log('hi ' + this.setTimeout)
    }.bind(window)
}

// Arrow Functions
const person3 = {
    name: "Klaus",
    age: 1240,
    hi: function() {
      console.log('hi ' + this.setTimeout)
      var some = () => {
            console.log('Hi ' + this.name)
      }
      return some();
    }
}
