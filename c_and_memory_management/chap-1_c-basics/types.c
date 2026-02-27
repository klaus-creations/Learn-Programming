// BASIC TYPES
// int --> Integer
// float --> Floting point number
// char --> Character just one => 'a', '1'
// char * --> like string in c which is collection of chars ==> "ethiopia"
//
//notes
// -- we cant change the types to the other after once we declaroe
// -- by default variable assignment is mutable so we can change the value
// -- making constant --> which we cant change the value
//    -> const int x = 5;
//    -> x = 10; // error

// COMMON FORMAT SPECIFIERS while printing
// %d --> digit(number)
// %f --> float
// %c --> Character
// %s --> string

#include <stdio.h>

int main () {
    int age = 21;
    float height = 1.77;
    char favChar = 'c';
    char * name = "Klaus";

    printf("Hello this is %s. I am %d and %f and i like %c ", name, age, height, favChar);

    return 0;
}
