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

// Function to free our memory allocation which we use in every Function
void stack_free(snek_stack_t *stack) {
    if (stack == NULL) {
        return;
    }

    // this is easy to forget so we can use this func everytime we need
    if (stack->data != NULL) {
        free(stack->data);
    }

    free(stack);
}

void stack_push(snek_stack_t *stack, void *obj) {
    if (stack->count == stack->capacity) {
        stack->capacity *= 2;
        stack->data = realloc(stack->data, sizeof(void*) * stack->capacity);
        if (stack->data == NULL) { return; }
    }

    stack->data[stack->count] = obj;
    stack->count++;
}

void *stack_pop(snek_stack_t *stack) {
    if (stack->count == 0) {
        return NULL;
    }

    return stack->data[stack->count];
}

int main () {
}
