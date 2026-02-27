// Pragma Oonce and header guards
// if we include more the same header file (like belows) accros our c code we will get into c error o to avod this we can include #pragma once header to the tell the complier just use one even if there is multiple header with the same name
#pragma once
#include <stdio.h>
#include "stdbool.h"
#include "stdint.h"

// Looping in c is almost the same with the others
void looping_with_for (int start, int end) {
    for ( int i = start; i < end; i++) {
        printf(" the number is %d \n", i);
    }
}

void looping_with_while (int start, int end) {
    int number = start;
    while ( number >= end ) {
        printf("The number is %d ", number);
        number++;
    }
}

// Todo do - while - loop
void looping_with_do_while (int start, int end) {
    int number = start;
    do {
        printf("The number is %d ", number);
        number++;
    } while ( start >= end);
}
// Console.log("Hello World")
int main () {
    // Using size_of
    printf("Program in C\n");
    int var = 2000000000;
    printf("%zu \n", sizeof(var));
    printf("type of boolean is %zu", sizeof(bool));
    return 0;
}



