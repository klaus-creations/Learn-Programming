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

## Variadic
Many Functions Specially in the standard library can take an arbitrary number of final arguments. This Accomplished by using "..." syntax in the function signature

```go
    // The following is just the same as pasing the slices like nums []int but in this way when we call the function we can pass it by separating by comma
    func sum (nums ...int) int {
        num := 0
        for i := 0; i < len(nums); i++ {
            num += nums[i]
        }
    }

    sum(1, 2, 3, 4)
    // as we know we have almost the same functionality with the fmt.Println(firstoutput, secondoutpt, thirdoutput)

```

## Spread Operator
This is the oppsite of the Veriadic function which gives us the ability to connect the slice and pass it to the veriadic function so variable... makes the normal slice to be a comma separated values which can pass to the veriadic function

## Append
Used to dynamically add elements to the slice
##### The append function is veriadic based on this all the following are valid syntax
```go
    slice := append(slice, firstValue)
    slice := append(slice, firstValue, secondValue)
    slice := append(slice, otherSlice...)

```

# Slice of Slices
Slices Can hold other slices effectively by creating matrix or 2d
```go
    rows := [][]int {}
```
## Slices Trick
```go
    // Dont do this
    someSlice := append(otherSlice, element)

    // Do this instead always
    someSlice := append(someSlice, element)

    // After update always re assign to itself

```

## Range
Go provide Simle and looking beautiful syntatic sugar to iterate over elements of slices
```go
    for INDEX, ELEMENT := range SLICE {

    }
    // example for this
    players := []string { "Cristiano Ronaldo", "Leonel Messi", "Neymar Junior", "Zinadine Zidane", "Kylian Mbappe" }

    for index el := range players {
        fmt.Printlne(index, el)
    }

```
