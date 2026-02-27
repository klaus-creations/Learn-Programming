package main

import "fmt"

// FIRST CLASS AND HIGHER ORDER FUNCTIONS
//First Class FUnctions -->

func add(x, y int) int {
	return x + y;
}

func multiply(x, y int) int {
	return x * y;
}

func aggregate(x, y,z int, arithematic func(int, int) int) int {
	return arithematic(arithematic(x, y), z);
}

// Curryinhg function
func selfMath(mathFunc func(int, int) int) func (int) int {
    return func (x int) int {
        return mathFunc(x, x);
    }
}



func main () {
	val := aggregate(1, 2,3, add);
	val2 := aggregate(1, 2, 3, multiply);

	fmt.Println(val);
	fmt.Println(val2);

	// Currying exampleiwt
	squareFunc := selfMath(multiply);
	fmt.Println(squareFunc(1));
	fmt.Println("Hello world")
}
