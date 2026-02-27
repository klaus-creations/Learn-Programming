// Both Obect Oriented Programming and functional programming is programming paradigm how we organize our code which makes it easy to extend and understand

// Their benefits
// Clear + understandable
// Easy To Mantain
// Memory Efficient
// DRY


// FACTORY FUNCTIONS
function createVampire (name, weapon) {
    return {
        name,
        weapon,
        attack() {
            console.log("Attacking with the " + weapon);
        }
    }
}

const elijah = createVampire("Eilijah", "Fire");
elijah.attack();
const damon = createVampire("Damon", "Speed");
damon.attack();



// Prototypical inheritance
const vampire = {
    attack: function () {
        console.log("Attacking with " + this.weapon)
    }
}
const createVampire2 = function (name, weapon) {
    // This Object.create creates a prototypical in heritance between the above vampire object
    const vamp = Object.create(vampire);
    vamp.name = name;
    vamp.weapon = weapon;

    return vamp;
}
const alena = createVampire2("Alena", "Sword");
alena.attack();




// CONSTRUCTOR FUNCTIONS
const Vampire2 = function (name, weapon) {
    // In the constructor function this will return an object and the 'this' keyword assign to the value that we are assign to but we must use the
    this.name = name;
    this.weapon = weapon;

}
// Note Every constructor function which create by the new keyword gets the prototype chain thing in here
Vampire2.prototype.attack = function () {
    console.log("Attacking with the " + this.weapon)
}
const Bonnie = new Vampire2("Bonnie", "Mind");
Bonnie.attack();


// OBJECT ORIENTED PROGRAMMING WAY
class Vampire3 {
    constructor (name, weapon) {
        this.name = name;
        this.weapon = weapon;
    }

    // note that everytime we instanciate the Vampire3 class with the new keyword the attack function not recreated to keep the memoryspace things under the constructor function are created again and again everytime we instanciate with the new keyword
    attack() {
        console.log("Attacking with the " + this.weapon)
    }
}

const stefan = new Vampire3("Stefan", "Teeth");
// In here stefan is an instance of the Vampire3 Class
console.log(stefan instanceof Vampire3); // true
stefan.attack();

// NOTE keep in mind that in javascript class and object oriented programming are just syntatic sugar we are just using prototypical inheritance not like java or c++ which actually implement class and oop things this class keyword comes after es6



























