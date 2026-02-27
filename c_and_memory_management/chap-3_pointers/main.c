// Variables --> human readable names that refer to some data in memory
// Memory --> big array of bytes and data is stored in the array

#include <stdio.h>
// Pointers always have the same size beacuse every pointer just keeps the memory address but sometimes it depends on the system architecture llke 32bit or 64bit

// TODO: array decay
unsigned long size_of_addr (long long i) {
    unsigned long j = sizeof(&i);
    return j;
}

// Note when we pass an arguments we are passing the copies of the data so if we update inside the function that doesnt update the original one it just update the copied values so keep this in mind everything like structs and other things
struct Something {
    int a;
};

void updateSomething (struct Something something) {
    something.a = 30;
}

// Pointers to Struct
typedef struct Coordinate {
    int x;
    int y;
    int z;

} coordinate_t;
// When we want to acces the element from the struct we use ( . ) operator
// coordinate_t c = { .x: 1, .y: 2, .z: 3 };
// c.x

int main () {

    // In C we can acces the memory location with &
    int age = 21;
    printf("The memory address of the age is %p\n", &age);
    // %p --> format specifieers for the age

    int x = 5;
    int y = x;
    int *z = &x; // ==> *z => ox2348 == memory location of x
    // Dereferencing the value of the pointer x
    int w = *z;

    printf("x is %d and y is %d %d %d\n", x, y, *z, w);
    x = 10;


    printf("after modify x is %d and y is %d  z is %d ans w = %d\n", x, y , *z, w);


    struct Something s = {.a = 20 };
    printf("value before update %d\n", s.a);
    updateSomething(s);
    printf("value after update %d\n", s.a);
    // so both values are the same so we should return the updated value from the function instead of just updating the passed thing

    coordinate_t c = { .x = 1, .y =  2, .z =  3 };
    coordinate_t *c_pointer = &c;
    printf("x: %d\n", c_pointer->x); // this equals with (*c_pointer).x // dereference and then access it
    // NOTE: the .operator has higher precedence than * so we must use parantheses when we dereference and access the element


    return 0;
}
