package main

import "fmt"

func getLogger(formatter func(string, string) string) func (string, string) {
	return func(s1, s2 string) {
		fmt.Println(formatter(s1, s2))
	}
}

func adder() func(int) int {
	sum := 0;
	return func(x int) int {
		sum += x
		return sum
	}
}
