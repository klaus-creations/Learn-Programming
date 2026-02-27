// ENUMS

#include <stdio.h>
typedef enum {
    MONDAY,
    TUESDAY,
    WEDNESDAY,
    THURSDAY,
    FRIDAY,
    SATURDAY,
    SUNDAY
} days_of_week_t;
// as an array it starts at 0 and goes all the way up to length - 1 like an array
// so the value of Monday will bceom 0

// Non Default Values
// we can give our enum values a default value
// and also if we give the first some element it starts increasing from there
// i think it has to be integer
typedef enum {
    SUCCESS,
    FAILURE = 340
} exit_status_t;


typedef struct Event {
    char* title;
    days_of_week_t day;
} event_t;


// SIZEOF ENUMS
// in general enums are just are int however if an enum value exceeds the int max range c compiler will use larger integer types like unsigned int and long
// so we will just get 4bytes ot 8bytes or maybe higher

int main () {
    event_t ev1 = {
        .title =  "Hackathon",
        .day = MONDAY
    };

    printf("%d\n", ev1.day);

    // SWITCH CASES
    // --use decriptive names and things like that


    return 0;
}
