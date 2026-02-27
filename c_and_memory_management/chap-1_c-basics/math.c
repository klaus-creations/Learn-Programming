#include "stdio.h"

int main () {
    // Every math operators works like in every programmng language
    int a = 5;
    // Decreament and increament operators with postfix and prefix prefer postfix always
    int b = a++;
    int c = --a;

    printf("%d , %d, %d \n", a, b, c);
    return 0;
}
