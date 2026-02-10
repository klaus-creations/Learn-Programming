#include <stddef.h>
#include <stdio.h>
#include <stdlib.h>

void allocate_int ( int **pointer_pointer, int value) {
    int *new_pointer = malloc(sizeof(int));
    *new_pointer = value;
    *pointer_pointer = new_pointer;
}

// Creating array of pointers // to create an array of strings because we need to store pointers inside an array because strings are just another pointer which points to a character
//

char ** create_string(int size) {
    char ** string = malloc(sizeof(char *) * 3);
    return string;
}

// Token Struct
typedef struct {
    char *literal;
    int line;
    int column;
} token_t;

token_t** create_token_pointer_array(token_t* tokens, size_t count) {
    token_t** token_pointers = malloc(count * sizeof(token_t*));

    if (token_pointers == NULL) {
        exit(1);
    }

    for (size_t i = 0; i < count; i++) {
        token_t *pointer = malloc(sizeof(token_t));
        token_pointers[i] = pointer;
        *pointer = tokens[i];
        // also this is valid
        *token_pointers[i] = tokens[i];
    }
    return token_pointers;
}


// VOID POINTERS
typedef enum {
    INT,
    FLOAT
} data_type_t;

void printValue(void *ptr, data_type_t type) {
    if (type == INT) {
        printf("Value: %d \n", *(int *)ptr);
    } else {
        printf("Value: %f \n", *(float *)ptr);
    }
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


    // For allocate_int function
    int value = 10;
    int *val_ptr = &value;
    int **val_ptr_ptr = &val_ptr;

    printf("Value: %d, val_ptr: %p, val_ptr_ptr: %p, *val_ptr: %d \n", value, val_ptr, val_ptr_ptr, *val_ptr);

    allocate_int(val_ptr_ptr, 20);
    printf("Value: %d, val_ptr: %p, val_ptr_ptr: %p, *val_ptr: %d \n", value, val_ptr, val_ptr_ptr, *val_ptr);


    return 0;
}
