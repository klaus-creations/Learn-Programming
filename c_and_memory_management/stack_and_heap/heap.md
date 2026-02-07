# The Heap
Is A pool of long lived memory shared accross the entire program.
-- As we know Stack is allocated and deallocated as function called and returned but for heap we have to take care of this by ourself
Heap called as dynamic memory because we allocated and deallocated it as we needed.

## Malloc
-- Malloc => memory allocation it is a standard library function in C. that allocates a specified number of bytes of memory on the heap and returns pointer to the allocated memory
 #### this new memory is uninitialized
##### it contains whatever data was there at the location
##### we (programmers) must ensure that allocated memory is properly initialized and after freed using the free() to avoid memory leaks

### calloc() --> allocates specified number of bytes of memory on the heap and returns the pointer to that location as malloc but in this case.. this memory is initialized at zero which means contains all zeroes

malloc and alloc will return a pointer to allocated to memory space or NULL if the allocation fails

## free
the free function deallocates memory that was previously allocated by malloc, alloc or realloc
-- free informs the OS to that memory can be used again

### Big Endian and Little Endia

