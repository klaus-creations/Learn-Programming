package main

import (
	"errors"
	"fmt"
	"math"
)

// An Interface With two method signatures
type shape interface {
	area() float64
	perimeter() float64
}

// rect struct which implements the above two methods with no arguments and return types
type rect struct {
	width, height float64
}

func (r rect) area() float64 {
	return r.width * r.height
}

func (r rect) perimeter() float64 {
	return 2 * r.width + 2 * r.height
}


// circle struct which implements the above two methods with no arguments and return types
type circle struct {
	radius  float64
}

func (c circle) area() float64 {
	return math.Pi * c.radius * c.radius;
}

func (c circle) perimeter() float64 {
	return 2 * math.Pi * c.radius;
}


// NOTE KEEP IN MIND THAT IN INTERFACES WE JUST IMPLEMENT OUR METHOD WICH HAVE THE SAME ARGUMENTS AND RETURN TYPES WE DONT CARE HOW THE METHODS IMPLEMENT THEM


// we can use the following function for both circle and rectangle because they both are shape
func calculatesAreaAndPerimeter (s shape) (float64, float64) {
	area := s.area();
	perimeter := s.perimeter();

	return area, perimeter;
}

// So after we pass our type to here we can check what type we have passed to it.. this is very helpful if we have type specific implementation or something like that
func getUnderlyingType (s shape) (string, error) {

	_, ok := s.(rect)
	if ok {
		return "It is Rectangle", nil
	}

	_, ok2 := s.(circle)
	if ok2 {
		return "It is Rectangle", nil
	}


	return "", errors.New("Wrong type")
}

// Type switches ( the same with the above but with better look and readability
func getunderlyingTypeWithSwitch (s shape) (string, error) {
	switch t := s.(type) {
		case rect:
			fmt.Println(t)
			return "It is rectangle", nil
		case circle:
			fmt.Println(t)
			return "It is rectangle", nil
		default:
			return "", errors.New("Wrong Type")
	}
}

func main ()  {
	fmt.Println("Interfaces in Go");
	rect1 := rect {
		width: 3.0,
		height: 2.0,
	}

	rec1Area, rec1Perimeter := calculatesAreaAndPerimeter(rect1);

	circ1 := circle{
		radius: 5.0,
	}

	circ1Area, circ1Perimeter := calculatesAreaAndPerimeter(circ1);

	fmt.Printf(" For Circle: - Area =  %v and Perimeter = %v \n", circ1Area, circ1Perimeter);
	fmt.Printf(" For  Rectangle: - Area =  %v and Perimeter = %v \n", rec1Area, rec1Perimeter);
}
