# Arrays
Arrays are fixed-size groups of variables of the same type
The type [n]T is an array of n values of type T

```go
    // Declaring array of 10 integers without initializing it
    var myInts [10]int;

    // Declare an initialized lieteral
    primes := [6]int {1, 3, 5, 7, 11}

```


# Slices
Slices are built on top of an array which gives us dynamic thing
```go
    // an array of 6 integers
    primes := [6]int {1, 3, 5, 7, 11}
    primeSlices := primes[0:4]

```
### Slices hold reference to an underlying array , and if you assign one slice to another both slices refer to the same array

#### when we pass slice to the function it passed by reference so if we change the value we are clicking an original value

## Make
We can create a new slices without underlying on some array with the Make keyword
```go
    // the int slice with length of 5 and capacity of 10 (which is underlying array size)
    mySlice := make([]int, 5, 10)

    // we can ommit the in the most cases and it is default to
    mySlice2 := make([]int, 5)

    // Creating slices with specific set of values
    // note inside the brcket if we add size it becomes array instead of slice so to make it slice we just have to remove the size only
    mySlice3 := []string{"Cristiano", "Messi", "Neymar"}

```

## length
How many ELementsare in the array
we can get the length of a slice using builtin len function
len(mySlice)

## capacity
Is the maximum length the slice may assume
we can get the capacity of a slice using builtin cap function
cap(mySlice)


