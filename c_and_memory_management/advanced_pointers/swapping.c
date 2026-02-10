// Integer Swapping
#include <stddef.h>
#include <stdlib.h>
#include <string.h>
void swap_ints(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

// String Swapping
void swap_strigs ( char **a, char **b) {
    char *tmp = *a;
    *a = *b;
    *b = tmp;
}

// Generic Swapping
void generic_swap (void *vp1, void *vp2, size_t size) {
    void *tmp = malloc(size);

    if (tmp == NULL) { return; }

    // tmp = vp1
    memcpy(tmp, vp1, size);

   // vp1 = vp2
    memcpy(vp1, vp2, size);

    // vp2 = tmp
    memcpy(vp2, tmp, size);

    free(tmp);
}
