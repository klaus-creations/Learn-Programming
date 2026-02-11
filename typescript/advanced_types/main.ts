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
