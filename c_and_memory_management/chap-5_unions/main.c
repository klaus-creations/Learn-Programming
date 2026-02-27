#include <stdio.h>

// In here they all sharing the same memory so in union it keeps the memory space with the highest type inside the union
// so the union size will be equal to the largest element might be long or string or float or double we dont know it
typedef union {
    int age;
    char* name;
} age_or_name_t;
// So this means either age or name but not both at the smae time if we use both it become struct

int main () {
    age_or_name_t an = {.age = 20};
    printf("%s \n", an.name);
    return 0;
}


// Memory Layout -- todo action
