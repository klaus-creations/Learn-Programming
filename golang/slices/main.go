package main

import "fmt"

func sum ( nums ...int ) int {
	num := 0
	for i := 0; i < len(nums); i++ {
		num += nums[i]
	}

	return num
}

func main () {
	arr1 := make([]int, 10, 30)
	arr2 := []int{1, 2, 3, 4, 5}
	fmt.Println(len(arr1))
	fmt.Println(cap(arr1))
	fmt.Println(len(arr2))
	fmt.Println(cap(arr2))


	fmt.Println("For Veriadic funcion")
	// We can pass the slices as a comma separated value to the veriadic function and then the rest will be the same as normal array passing
	total := sum(1, 2, 3)
	fmt.Println(total)

	// Spread Operator used to make the normal slices to be as comma separated value to pass to the veriadic function

	numbers := []int { 2, 4, 6, 8, 10 }
	total2 := sum(numbers...)
	fmt.Println(total2)

}
