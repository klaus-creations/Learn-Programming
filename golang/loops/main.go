package main

import "fmt"

func fizzbuzz (num int) string {
	if num % 3 == 0 {
		return "fizz"
	} else if num % 5 == 0{
		return "buzz"
	} else if num % 5 == 0 && num % 3 == 0 {
		return "fizzbuzz"
	}

	return ""
}

func main  () {
	// We write the for loop like the following
	for i := 0; i < 5; i++ {
		fmt.Println(i)
	}

	// for loop without a condition
	for i :=0; ; i ++ {
		if i * 2 == 20 {
			break
		}
		fmt.Println(i)
	}

	// While Loop like for loop
	num := 0;
	for num < 5 {
		fmt.Println(num);
		num++
	}

	// for loop with continue
	for i := 0; i <= 10; i++ {
		if i % 2 != 0 {
			continue
		}

		fmt.Printf("The number %v is even number \n", i)
	}
}
