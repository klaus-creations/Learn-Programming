# Loops
#### In go its loop is similar to C-like syntax
```go
    for INITIAL; CONDITION; AFTER; {
        // code in the loop
    }

    for i := 0; i < 10; i++ {
        fmt.Println(i);
    }

```

### We can omit the condition part from the for structure and we can manually stop the loop based on some condition inside the loop with return

## No While Keyword

we can implement the while condition thing with for keyword by just saying the condition part
``` go
for CONDITION {}
```


