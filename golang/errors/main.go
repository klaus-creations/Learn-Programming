package main

import (
	"errors"
	"fmt"
)

type user struct {
	name string
	age int
}

func getUser () (user, error)  {
	user1 := user {
		name: "Klaus",
		age: 1400,
	}

	if true {
		return user1, nil
	}

	return user1, errors.New("Cant get the user")
}


// Custom error interfaces just implement the Error method with no arguments and string return type and then under need the hood it can implement the official go error interfaces

type divideError struct {
	divisor float64
}

func (d divideError) Error () string {
	return fmt.Sprintf("cannot divide by dividen %v \n", d.divisor)
}

func divide(devidend, divisor float64) (float64, error) {
	if divisor == 0 {
		return 0.0, errors.New("Somethin went wrong")
	}
	return divisor / devidend , nil
}

func main () {
	user, err := getUser();

	// We handle the error in here
	if err != nil {
		fmt.Println(err);
		panic("Program stopped")
	}

	fmt.Println(user)
}
