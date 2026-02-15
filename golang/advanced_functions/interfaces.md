# Advanced Functions
## FIrst Class Functions
###### A function that can be treated like any other values.
###### A function type is dependent on the types of its parameters and return values.

## Higher Order Functions
###### a function which takes another function as an argument or return other function as a return value

## Currying
###### is when a function accepts one or more functions as an argument and returns a new function
```go
    func selfMath(mathFunc func(int, int) int) func (int) int {
        return func (x int) int {
            return mathFunc(int, int);
        }
    }

```
## Defer
###### It allows a function to executed automatically just before its enclosing function returns

## Closures
###### Is a function that references variables from outside its own function body
```go
    func concatter() func(string) string {
        doc := " "
        return func (word string) string {
            // this function has the access to its parent func because of that it can acces the doc variable
            doc += word + " "
            return doc
        }
    }

```
