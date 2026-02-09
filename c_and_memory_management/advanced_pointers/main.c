#include <stdio.h>
#include <stdlib.h>

void allocate_int ( int **pointer_pointer, int value) {
    int *new_pointer = malloc(sizeof(int));
    *new_pointer = value;
}

int main () {
    int v1 = 1;
    int v2 = 2;
    int checkPoint = 0;

    int *ptr = &v1;
    printf("%p\n", ptr); // ox123
    int **ptr_ptr = &ptr;
    printf("%p\n", ptr_ptr); // ox234
    checkPoint = **ptr_ptr;
    printf("%d\n", checkPoint); // 1

    ptr = &v2; // 0x8989
    printf("%p\n", ptr); // 0x8989
    checkPoint = **ptr_ptr;
    printf("%d\n", checkPoint); // 2


    return 0;
}
