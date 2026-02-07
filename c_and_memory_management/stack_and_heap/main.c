#include <stdio.h>
#include <stdlib.h>

// Stack
typedef  struct {
    int x;
    int y;
} coord_t;

coord_t new_coord (int x, int y) {
    coord_t c;
    c.x = x;
    c.y = y;

    return c;
}

// Heap
int *new_int_arr (int size) {
    // As we knoe we dont know the size of the array and also we need this array out of this function so we need to use heap memory
    // we allocate with the byte of (size * intsize)
    int *new_arr = (int *)malloc(size * sizeof(int));
    if (new_arr == NULL) {
        fprintf(stderr, "Memory Allocation Failed");
        exit(1);
    }
    return new_arr;
}

int main () {
    coord_t c1 = new_coord(10, 20);
    coord_t c2 = new_coord(30, 40);
    coord_t c3 = new_coord(50, 60);

    printf("c1: %d , %d \n", c1.x, c1.y);
    printf("c2: %d , %d \n", c2.x, c2.y);
    printf("c3: %d , %d \n", c3.x, c3.y);

    int size = 6;
    int *arr_of_6 = new_int_arr(size);
    for (int i = 0; i < size; i++) {
        arr_of_6[i] = i + 1;
    }
    printf("this is first element from allocated array of memory %d \n", *arr_of_6);
    free(arr_of_6);
    return 0;

}
