//.1. push()
//adds elements to the end of an array and returns new length

//syntax : array.push(element1, element2,....)

let numbers=[1,2,3,4,5]

let newlength=numbers.push(7,8)
//console.log(numbers)
console.log(newlength)


//2. pop()
//syntax:  array.pop()
//removes the last element and returns it

let fruit=["apple","banana",'orange']
 let removedfruit=fruit.pop()
 console.log("after poping:", fruit)
 console.log("removed fruit:", removedfruit)

 //3 shift()
 //removes the first elements in the array an dreturns it
 //syntax: array.shift()

 let fruits=["apple","banana",'orange',"pappaya"]

 let removedfruit=fruits.shift()
 console.log("after shifting:",fruits )
 console.log(removedfruit)

 //4. unshift()
 //adds elements to the first and returns length
 //syntax: 
 //array.unshift()

let fruits=["apple","banana",'orange',"pappaya"]
let afteraddfruitd=fruits.unshift("mango","kiwi")
console.log("afterunshit:", fruits)
console.log("Added fruit:", afteraddfruitd)


//5. concat()
//it combines arrays, it  does not modify the original array.

let arr1=[1,2,3]
let arr2=[5,6,7]
let arr3=[8,9,10]

//let combinedarray=arr1.concat(arr2).concat(arr3)

//it can also write : 
let combinedarray=arr1.concat(arr2,arr3)
console.log("after combined thr array list:", combinedarray)   //[1,2,3,5,6,7,8,9,10]

//ex 2
let arrr=[1,2,3]
 let comined_arr=arrr.concat([4.5])
 console.log(comined_arr)  //[1,2,3,4,5]

 //6. slice()
 //Extract the part of an array(end index is exclusive)

 //syntax: array.slice(start,end)

 //ex1: 
 let fruits=["apple","banana",'orange',"pappaya"]

 let afterslice=fruits.slice(1,3)     //1-3 means 1 means banana, 3 means we need to consider 3-1=2, so 2 means orange. it will print banan and orange

 //console.log("after slicing:",afterslice)    //banana orange
 //console.log(fruits)

 console.log(fruits.slice(0,5))   //[ 'apple', 'banana', 'orange', 'pappaya' ]


 //7. splice()

 //Adds/removes the elements(modifies the original array)
 //syntax
 // array.splice(start, delete count, elent1, element2, ..)

 //ex1 removes the element

 let fruits=["apple","banana",'orange',"pappaya"]
let removedelement= fruits.splice(1,2) 
  //here 1 is starting index and 2 is how many elements to be deleted
  console.log(removedelement)
  console.log(fruits)
//ex2 adds the element, no deletion=== here we should not add delete count, instead we need to add only 0(zero)
 
 let fruits=["apple","banana",'orange',"pappaya"]
 let afteradd=fruits.splice(2,0,"grapes","butter")
  
  console.log("afrer adding:",fruits)   //[ 'apple', 'banana', 'grapes', 'butter', 'orange', 'pappaya' ]

  // ex3  remove and adding
let fruits=["apple","banana",'orange',"pappaya"]
let removeandreplace=fruits.splice(2,1,"cherry")
console.log(removeandreplace)                  //orange
console.log("after replaced fruit:", fruits)   //[ 'apple', 'banana', 'cherry', 'pappaya' ]


//8. indexof()
//syntax:  array.index(searched elememt)
let fruits=["apple","banana",'orange',"pappaya"]

//let indexelement=fruits.indexOf("orange")
//console.log(indexelement)    //2 

//if there is no index or if we enter invalid index which is not there

let indexelement=fruits.indexOf("kiwi")   //kiwi is not there in the array then output is -1
   
console.log(indexelement)     //-1

//9. at()
//syntax: array.at(index)
let fruits=["apple","banana",'orange',"pappaya"]
indexelement=fruits.at(3)
console.log(indexelement)

//10. includes() : searching an element, checks if the element exists
//array.includes(element, from index)

let fruits=["apple","banana",'orange',"pappaya"]

//let incudesfruit=fruits.includes("apple")
//console.log(incudesfruit)

let incudesfruit=fruits.includes("mango")
console.log(incudesfruit)

//11.toString()
//convert array into string

//ex1. 
let numbers=[1,2,3,4,5]
console.log(typeof(numbers))  //object

let strings=numbers.toString()
console.log(strings)
console.log(typeof(strings))  ///string

//ex2
let char_arr=['w','e','l','c','o','m','e']
console.log(typeof(char_arr))     //object

let charstring=char_arr.toString()
console.log(charstring)
console.log(typeof(charstring))   //string


//12. reverse() ==reverse tthe element of an array in place. 
// The first array element becomes the last, last element becomes first.

//syntax: Array.reverse()
let numbers=[1,2,3,4,5]
numbers.reverse()
console.log(numbers)

let fruits=["apple","banana",'orange',"pappaya"]
 fruits.reverse()
 console.log(fruits)


//13. flat() flattens nested  arrays

let arr=[[1,2],[3,4],[5,6]]   // nested
 console.log(arr.flat())    //[ 1, 2, 3, 4, 5, 6 ]

 //14. sort()
 //syntax: array.sort()
//ex 1
 let fruit=["pappaya","cherry","apple","banana"]
 console.log(fruit.sort())   //[ 'apple', 'banana', 'cherry', 'pappaya' ]

//ex 2:
let number=[10,2,5,21,8,6]
console.log(number.sort())   // 10, 2, 21, 5, 6, 8 ]  --wrong , not posible for numbers,  (compares as string) 

//ex 3 
let numbers=[200,100,150,50]
numbers.sort()
console.log(numbers)  //[ 100, 150, 200, 50 ]   WRONG (compares as string)
//limitations

//ex 4, solving the sorting probelmm for numbers
//if the number is negative, a comes before b
//if the number is positive, b comes before a
//if result is 0--no change

let numbers=[200,100,150,50]
numbers.sort((a,b)=>{
    return (a-b)
})
console.log(numbers)   //[ 50, 100, 150, 200 ]
//Explanation: 
//200-100=100---positive -swap--100
//150-50=100--positive--swap-50


//15 Array De-structuring
//Extract the values from arrays into variables using destructuring syntax

//the rest operator..collects remaining elements

let arr=[10,20,30]
console.log(arr)   [ 10, 20, 30 ]

//ex1
let[a,b,c]=[10,20,30]
console.log(a)   //10
console.log(b)   //20
console.log(c)   //30

//ex2 
let[a,b,c,...d]=[10,20,30,40,50,60]
console.log(a)   //10
console.log(b)   //20
console.log(c)   //30
console.log(d)   //[ 40, 50, 60 ]


