package main

import "fmt"

func sum ( nums ...int ) int {
	num := 0
	for i := 0; i < len(nums); i++ {
		num += nums[i]
	}

	return num
}

// Exercise to work on

type  costPerDay struct{
	day int
	cost float64
}

func createMatrix (rows, cols int) [][]int {
	matrix := make([][]int, 0)
	for i := 0; i < rows; i++ {
		row := make([]int, 0)
		for j := 0; j < cols; j++ {
			row = append(row, i * j)
		}
		matrix = append(matrix, row)
	}
	return matrix
}

func getCostsByDay (costs []costPerDay) []float64 {

	// if len(costs) == 0 {
	// 	return []float64{};
	// }
	//
	// firstDay := costs[0].day
	// var lastDay int
	// for  i := firstDay; i < len(costs); i++ {
	// 	lastDay = costs[i].day
	// }
	//
	// result := []float64{};
	// var sum float64
	//
	// for i := 0; i <= lastDay; i++ {
	// 	sum = 0.0
	// 	for j := 0; j < len(costs); j++ {
	// 		if i == costs[j].day {
	// 			sum += costs[j].cost
	// 		}
	//
	// 	}
	//
	// 	result = append(result, sum)
	// }
	//
	// return result

	result := []float64{}
	for i := 0; i < len(costs); i++ {
		cost := costs[i]
		for cost.day >= len(result) {
			result  = append(result, 0.0)
		}

		result[cost.day] += cost.cost
	}

	return result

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

	// For the Exercie
	costsPerWeek := []costPerDay {
		{day: 0, cost: 4.0},
		{day: 1, cost: 2.2},
		{day: 1, cost: 3.1},
		{day: 5, cost: 2.5},
	}

	res := getCostsByDay(costsPerWeek)
	fmt.Println(res)
}
