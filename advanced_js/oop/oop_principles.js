class Character {
    constructor (name, weapon) {
        this.name = name;
        this.weapon = weapon;
    }
    attck() {
        console.log(`Attacking with the ${this.weapon}`)
    }
}

class Vampire extends Character {
    constructor (name, weapon, age) {
        super(name, weapon)
        this.age = age;
    }
}
const klaus = new Vampire("Niklaus", "Fire", 1240);
console.log(klaus.attck());
