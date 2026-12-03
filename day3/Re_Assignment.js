//var and let --re-assignment is allowed
//const---------re-assignment is not allowed.



//Example1: var allows re-assignment 

var age=30
age=35
console.log(age)   //35


//example 2: let  allows re assignment

let score=50
score=60
console.log(score)

//Example 3: const can not allow re assignment
const price=100
price=200
console.log(price)  //type error: Assignment to constant variable
