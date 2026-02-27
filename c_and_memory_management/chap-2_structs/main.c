// Structs are just a simple way to group multiple fields or data points into one object put them all
// there is no concepts like inheritence, class methods and static variables
// structs are mostly the same with objects with but the key thing is they dont have any behavior they are just data
// car.tiles or car -> tiles

#pragma once

// Basic Simple struct
#include <stdio.h>
struct Coordinate {
    int x;
    int y;
    int z;
};

// We can use struct as a return type of the function
struct Coordinate new_coord ( int x, int y, int z ) {
    struct Coordinate c = {
        .x = x,
        .y = y,
        .z = z,
    };
    return c;
}
struct Coordinate scale_coordinate ( struct Coordinate coord, int factor ) {
    struct Coordinate scaled = coord;

    scaled.x *= factor;
    scaled.y *= factor;
    scaled.z *= factor;
    return scaled;
}


// I think till this point we are tired of using struct StructName each and everytime and there is a way to avoid this we can us the typedef keyword and after the struct body we can give a simple name that we can use over and over again

typedef struct Struct1 {
    char * name;
    int age;
} simple_t;
// use _t it is just a convension

int main() {
    // Initializing the structs
    // 1 --> Zero initializer
    struct Coordinate c =  { 0 };

    // 2 --> Positional initializeri
    struct Coordinate c2 =  { 20, 20, 20 };

    // 3 ->> Designated Initializer ==> Preffered way
    struct Coordinate c3 = {
        .x = 20,
        .y = 20,
        .z = 20,
    };

    // Accecing the filed ( done by . operator );
    c.x = 20; // setting the x value
    printf("x value in c is %d \n", c.x);

    return 0;
}
