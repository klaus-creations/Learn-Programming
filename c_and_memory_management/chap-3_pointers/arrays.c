// Arrays
// -- An array is a fixed size, ordered collection of elements
// -- they can hold elements of the same type
// -- they stored in contigous memeory, like structs

#include <stdio.h>

// Array of structs
typedef struct Coordinate {
    int x;
    int y;
    int z;
} coordinate_t;

int main () {
    int numbers[5] = { 1, 2, 3, 4, 5 };

    // Lets iterate and pirint each element
    for ( int i = 0; i < 5; i++ ) {
        printf("original array");
        printf("Number is %d \n", numbers[i]);
    }

    // Updating Values in an array
    numbers[0] = 10;
    numbers[1] = 20;
    for ( int i = 0; i < 5; i++ ) {
        printf("Updated array");
        printf("Number is %d \n", numbers[i]);
    }

    // arrays as pointers
    // numbers can act as the address for the first element in the array in this case for 1
    int *a = numbers;
    printf("The first element is %d \n", *a);

    // Accesing the elements via indexing
    int first_element = numbers[0];
    int second_element = numbers[1];
    // this above one equals with
    int first_element1 = *numbers;
    int second_element1 = *(numbers + 1);

    int *p = numbers + 2; // this p pointer points to the third element in the numbers array which is ome memory address as we know array elements are store in contigous memory locationt
    //

    coordinate_t struct_arr[3] = {
        { 1, 2, 3 },
        { 4, 5, 6 },
        { 7, 8, 9}
    };

    // Array Casting
    // we can cast this struct array to an integer and we can loop over them
    int *casted = (int *)struct_arr;
    for (int i = 0; i < 9; i++) {
        printf("Casted element -> %d\n", casted[i]);
    }

    int intArray[10];
    char charArray[10];
    double doubleArray[10];

    printf("Size of integer array of size 10 is %zu \n", sizeof(intArray));
    printf("Size of character array of size 10 is %zu \n", sizeof(charArray));
    printf("Size of double array of size 10 is %zu \n", sizeof(doubleArray));



    return 0;
}
