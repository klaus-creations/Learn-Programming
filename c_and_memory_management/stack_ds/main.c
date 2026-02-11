#include <stddef.h>
#include <stdlib.h>
typedef  struct {
    size_t count;
    size_t capacity;
    void **data;
} snek_stack_t;

snek_stack_t *stack_new( size_t capacity) {
    snek_stack_t *s = malloc(sizeof(snek_stack_t));
    if (s == NULL) { return NULL; }

    s->count = 0;
    s->capacity = capacity;
    s -> data = malloc(sizeof(void *) * capacity);
    if (s->data == NULL) { return NULL; }

    return s;
}

int main () {
}
