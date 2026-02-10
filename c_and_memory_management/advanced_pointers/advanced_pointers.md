# Advanced Pointers
To be clear again pointers are just a values that is and adress

## Void Pointers
As we know void in c is just nothing.. => nothing to be return or no argument in function context
###### Void* (void pointer) tells the compiler that this pointer could point to anything. that is why void pointers also called generic pointers
###### Since they dont have any specific type we cant dereference it and start using them before that we have to cast them to specifc type

## Casting to Void Pointers
When casting a specific type pointer to a void pointer, no type information is retained, allowing the void pointer to point to any data type
```c
    int number = 42;
    void *generic_ptr = &number;

    // This is not allowed
    printf("this is the number %d \n", *generic_ptr);

    // this is possible after we cast to appropriate type we dereference it
    printf("this is the number %d \n", *(* int)generic_ptr);
```
