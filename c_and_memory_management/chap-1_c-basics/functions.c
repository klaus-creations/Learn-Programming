#include "stdio.h"

// this is the way to write function with what type we return from it
float add (int x, int y) {
    return (float) (x +y);
}

// void
// we can use void in this two primary ways
// 1 --> To explicily said the function not take any arguments
// 2 --> when the function doesnt return anything

// first usecase
char * greeting(void) {
    return "Hello Everyone";
}

// Second usecase
void greeting2 (char * name) {
    printf("Hey %s how u doinn\n", name);
}

// Note --> void in C is not like None in python which cant be assigned to a value or can be type of the variable we can just use them only in the two usescases only

int main () {
    float result = add(2, 3);
    printf("The result is %f\n", result);

    return 0;

}
