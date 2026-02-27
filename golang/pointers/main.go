package main

import "fmt"


type Car struct {
	color string
}

func (c *Car) setColor(color string){
	c.color = color
}

func main () {
	c := Car{
		color: "red",

	}

	fmt.Println(c.color)

	c.setColor("blue")
	fmt.Println(c.color)
}
