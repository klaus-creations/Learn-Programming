# Interfaces
Interfaces are collection of method signatures. this means inside the interface we will write how our methods look with the name arguments and return only we dont write any of the implemntations examples
    - area() float64 -- area method with zero argument and float64 return
    - perimeter (height, width float64) float64 -- perimeter method with two args and float64 return
###### A type implements an interface if it has allof the methods of the given interface defined on it

##### One type can implement more than one interface
Look that in java and some other programming languages we implement an an inetrface using implements keyword bu go does this automatically so we dont have to do anything on this if our type mplements the given method in the interface we can use that interface

-- for readability and better understanding for what is the intention of the interface it is better to name our arguments eg
```go
    type Copier interface {
        Copy (sourceFile, destinationFile string) string
    }
```

## Type Assertion
Is getting the underlying type we implement with by simply saying g, ok := interface.(type)unction calculates both and return

## Clean Interfaces
### Keep Interface Small
### Interfaces shouldnt know about about satisfying types.. we can simply get that with type assertion ot type switch
### Interfaces are not clesses

