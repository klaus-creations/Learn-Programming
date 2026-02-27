#include "stdio.h"

// If statement is just the same as the other
char * get_temp_status ( int temp) {
    if (temp < 70) return "too cold";
    else if (temp > 90) return "too hot";
    else return "just normal";
}


int main () {
    char * status = get_temp_status(20);
    printf("Our temperature status is %s \n", status);

    return 0;

}


