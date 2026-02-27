#include "stdbool.h"
#include <stdio.h>
#include <string.h>
// -- the length of the c string is calculated by by the position of null terminator ('\0')
// -- functions like strlen() calculates the length of the string by iterating over the arr of chars until null terminator occured
// we should consider things to avoid buffer overflow


char* concat_string_func ( char *str1, const char *str2 ) {
    int idx = 0;
    char *str3;
    while (true) {
        if (str1[idx] == '\0') {
            break;
        }
        str3[idx] = str1[idx];
        idx++;
    }

    int idx2 = 1;
    while (true) {
        if (str2[idx2] == '\0') {
            break;
        }
        str3[idx + idx2] = str2[idx];
        idx2++;
    }
    return str3;
}

// STRING LIBRARY


int main () {
    // In C we can declare strings in two ways
    char first[50] = "Klaus";
    // in the above one we allocate memory with 50 contigous characters the first are alloclated with "klaus\" and the rest with some shits
    char *second = "-creations";
    // we just assign on the memory with contigous chars "-creations\0"
    strcat(first, second); // --> concatinating second into the first so now that empty fields in the first add some stuffs to it until creation fit

    // Custom concatination
    // char* result = concat_string_func( "Klaus", "-creations" );
    // printf("The result of the function is %s\n", result);

    // String libraries
    // -- strcpy -> copies string to another;
    char a[] = "Hello";
    char b[6];
    strcpy(b, a); // --> now b contains a

    // strcat -> append to other
    char c[12] = "Hello";
    char d[] = " World";
    strcpy(c, d); // --> now b contains a

    // strlen return the length of the of string by excluding the null terminator
    size_t len_a = strlen(a);

    // strcmp --> compare two strings lexicographically sort next to each other even of it is text

    // strncopy --> copies specified numbers of characters from the one string to another

    char* e = "Hello";
    char* f;
    strncpy(f, e, 3); // f = "Hel"
    f[3] = '\0'; // adding null terminator

    // strncat --> concatinate small specified chars from one to another like the above but in this case it is concatination

    // strchar --> finds the first occurance of the character from string
    // strstr --> finds the first occurance of siubstring from string
    char str[] = "Hello World";
    char *pos1 = strchr(str, 'e');
    char *pos2 = strstr(str, "ell");

    printf("%s %s", pos1, pos2);



    return 0;
}




