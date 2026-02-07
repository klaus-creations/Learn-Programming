# Stack
The stack is where the local variables are stored. When the function is called the new stack frame is created in memory to store the function's paramaters and local variables.
when the function returns, its entire stack frame is deallocated.

#### STACK --> LAST IN FIRST OUT
Each time function called new frame is pushed onto the stack.. then when the function returns it's frame is popped off the stack....

## Why Stack
#### Efficient Mememory Management
#### Chache Friendly Memory Management
#### Automatic Memory Management
#### Inherent Thread Safety

## Stack Overflow
As we know stack is great but we have to know that it has limited size..
So if we just push thing to it without popping it.. we get in to stackoverflow

## Pointers to Stack
The following is not we shouldn return local variable address because it is done after the function is called
```c
coord_t *new_coord (int x, int y) {
    coord_t c;
    c.x = x;
    c.y = y;

    return &c;
}
```

