// NOTE: intersection types
// Intersection means when we combine more than one type and get the combination of this two types

// WITH TYPE
type Admin = {
  name: string;
  privilages: string[];
};
type Employee = {
  name: string;
  startDate: Date;
};
// so now this containes both in the Admin and Employee
type ElevatedEmployee = Admin & Employee;
const el1: ElevatedEmployee = {
  name: "Klaus",
  privilages: ["Create Server", "Control Database"],
  startDate: new Date(Date.now()),
};

// WITH interfaces
interface Admin1 {
  name: string;
  privilages: string[];
};
interface Employee1 {
  name: string;
  startDate: Date;
};// Also this is the same as above but with interfaces
interface ElevatedEmployee1 extends Admin1, Employee1 {}
const el11: ElevatedEmployee1 = {
  name: "Klaus",
  privilages: ["create server", "control database"],
  startDate: new Date(Date.now()),
};

// The type keyowrd can work with any type
type Combinable = string | number;
type Numeric = boolean | number;

// This gves us the intersecting type which exist in both parts
type Universal = Combinable & Numeric;

const f1: Universal = 12;

// Note: in uniion types the intersection gives whch they have in common and in object types like type something{} or interfaces gives us the combination

// NOTE: TYPE GUARDS
// type guarding on primitive types
function add (a: Combinable, b: Combinable) {
    // Type Guarding from getting abnormal result
    if (typeof a === "string" || typeof b === "string") {
        return a.toString() + b.toString();
    }

    return a + b;
}

// type guarding in object types like type or interface
type UnknownEmployee = Admin | Employee;
function printUserInformation(user: UnknownEmployee) {
    // we can simply print this because of name field exists in both Admin and Employee;
    console.log("Name: ", user.name);
    // but when we access one of the fields which exists only in the one type which should first check (type guarding)
    if ("privilages" in user) {
        console.log("privilages are: ", user.privilages);
    }
    if ("startDate" in user) {
        console.log("startDate is: ", user.startDate);
    }
}

// type guarding on classses
class Car {
    drive() {
        console.log("Driving a car...");
    }
}

class Truck {
    drive() {
        console.log("Driving a car...");
    }

    loadCargo(amount: number) {
        console.log("loading cargo " + amount + " .....");
    }
}

type Vehicle = Truck | Car;
const v1 = new Car();
const v2 = new Truck();

function userVehicle(vehicle: Vehicle) {
    vehicle.drive();

    // Checking if our Vehicle is truck with instanceof
    if (vehicle instanceof Truck) {
        vehicle.loadCargo(200);
    }
    // The following is possible but just not recommended we may miss type or something
    if ("loadCargo" in vehicle) {
        vehicle.loadCargo(200);
    }
}

// Discriminated Unions
// As we know we can type guard our interfaces or types but that will get worse as soon as our values increases.. because we will face a lot of if else and we may miss type when we try to acces ' "something" in someType ' so instead of this we add one field in all maybe type or kind and then based on that we can check our values

interface Bird {
    name: "Bird"
    kind: "bird"
    flyingSpeed: number;
}

interface Horse {
    name: "Horse"
    kind: "horse"
    runningSpeed: number;
}

interface Fish {
    name: "Fish"
    kind: "fish"
    swimmingSpeed: number;
}

type Animal = Fish | Bird | Horse;


function printAnimalSpeed( an: Animal) {
    let speed: number;

    switch (an.kind) {
        case "fish":
            speed = an.swimmingSpeed;
            break;
        case "bird":
            speed = an.flyingSpeed;
            break;
        case "horse":
            speed = an.runningSpeed;
            break;
    }

    console.log(an.name + " is running at speed of " + speed);
}

// Type Casting
// When we get this from the dom we know that this is and html paragraph element
const paragraphElement = document.querySelector("p");
// this is type is HTMLParagraphELement | null --> because it may fail
// but we dont know the type of the following it maybe paragraph or input or something but as a developer we know that this is an html element which input because we are selecting it as an id so we have to cast it to input element

const inputElement = document.getElementById("input-el");
// this type is HTMLElement | null so we cant acces .value thing so we have to tell ts this is and htlminput element
const inputElement1 = <HTMLInputElement>document.getElementById("input-el");
if (inputElement1) inputElement1.value = "Something in her";
// so this works perfetcly fine (note we have to make sure that the selected element is actually an input ts no longer check by going to an html file"
// but as we know <> tag will use in different scenario in case of react or other libraries als there is another alternative but the functionality is almost the same
const inputElement2 = document.getElementById("input-el") as HTMLInputElement;

// Note that this will with any type based on that the type we dont which comes from somewhere where our ts file no longer have the knowledge about the type


// NOTE: INDEX PROPERTIES
// this means when we make our all properties or fields in our interface or type object all to have the same type for example an error object all must should return string things but we dont how many we need so we will make all to follow one thing
interface ErrorContainer {
    // We can only write one like this
    // this means every thing with this interface type must only contain properties that can be string and their value must be a string and also we can add other properties with our choice name but it must has to be a string
    [prop: string]: string;
    // common property as we need but it must be a string
    // so the following must include in each one but keep in mind we can have as much as property we want but it has to all string
    id: string;
}

const someError: ErrorContainer =  {
    id: "1",
    email: "Email must start with the most prominent way",
    //....

}

// NOTE: FUNCTION OVERLOADS
// look there are a situations like we dont surely know what is our function return type based on our arguments or something so in this time there is a concept function overload we tell our function to return something based on somecondition like arguments type see the following example

type NumOrStr = string | number;

// we tell our function that what will be our return based on our arguments so this will give us the power on the return to work with... so we are sure what will be the returned value
function adding (a: number, b: number): number;
function adding (a: string, b: string): string;
function adding (a: string, b: number): string;
function adding (a: number, b: string): string;
function adding (a: NumOrStr, b:NumOrStr) {
    // as we know this return can be either number or string so we have to make sure to work with this thing
    if (typeof a === "string" || typeof b === "string" ) {
        return a.toString() + b.toString();
    }


    return a + b;
}

// Optional Chaining ?. check if something exist and then access the value we want specially in fetching or something similar like that


// Nullish Coelescing ?? this is if the value we gets is either null undefined we assign this value to it.. so val = somethingFetched ?? "DEFAULT" if it is undefined or null only with regular js we have || but this only checks if its falsy value only so for exampke it gives us false with "" so we have to make sure that







