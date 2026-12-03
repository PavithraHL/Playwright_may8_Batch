
//1. length- returns the number of characters in string.
//length is a property not a method


let str="welcome"

console.log(str.length)   //7


//2. to Uppercase and toLowercase

let str="welcome"

console.log(str.toUpperCase())   ///WELCOME
console.log(str.toLowerCase())  //welcome 


//3. charAt(index)---returns the character of specified index in string

let str="welcome"
//console.log(str.charAt(3))   //c
 console.log(str.charAt(0))    //w

 //indexeof(string)

 console.log(str.indexOf('c'))   //3
 console.log(str.indexOf('come'))  //3  it will consider first index only
 console.log(str.indexOf('abc'))    //-1   if there is no char at the string, then it is givig -1, not thrown error
 
 //4 substring(start index, end index)

 // NOTE: end index is exclusive, it means end index-1
 let str="welcome"

 console.log(str.substring(0,3))  //   wel: 0,3-1==(0,2) so output is wel
 console.log(str.substring(3,7)) //come
 console.log(str.substring(4,9)) //ome   even though 9 is not there, it will fetch last char

 //5. includes()  --case sensitive   --return boolean values
 str="welcome to java script"
 console.log(str.includes("wel"))   //true
console.log(str.includes("welcome"))   //true
console.log(str.includes("ipt"))  //true
console.log(str.includes(" "))  //true space is there
console.log(str.includes(" cvbbb"))  //false

//6 starttwith()  and endwith()  --return boolean values

let str="hellow, javascript!"
console.log(str.startsWith("he"))   //true
console.log(str.startsWith("hellow"))  //true
console.log(str.endsWith("!"))    //true
console.log(str.endsWith("yuiyiu"))  //false

//7 replace()
 let str="hello java"
 console.log(str.replace("hello","welcome"))   //welcome java
console.log(str)   //hello java

//8 split() split/separete string into asn array based on delimeter
//returns array
//delimeter means separator

//ex1:
let str="hello world"
let arr=str.split(" ")   //here space is delimeter
console.log(arr)    //[ 'hello', 'world' ]

//ex2
let months="jan,feb,mar"
let splitmonth=months.split(",")
console.log(splitmonth)   //[ 'jan', 'feb', 'mar' ]

//ex3
let str="a-b-c-d"
let spilt1=str.split("-")  //- is delimeter
console.log(spilt1)   //[ 'a', 'b', 'c', 'd' ]

//ex4 
let str="abc@gmail.com,xybc"
let split=str.split("@")
console.log(split)    //[ 'abc', 'gmail.com,xybc' ]

let split2=str.split(",")
console.log(split2)                 //[ 'abc@gmail.com', 'xybc' ]

//9 join()  the join() methos joins all the array elements into a string
//this is an array method
//same as tostring() for array

let elements=["fire","air","water"]
console.log(elements.join())    //fire,air,water
console.log(elements.join("-"))   //fire-air-water

//10 trim(), trimstart(), trimend()

let str="     welcome to    "

//console.log(str.trim())
console.log(str.trimStart()) //welcome to  
console.log(str.trimEnd())

//11. concat():  joining strings

str1="welcome"
str2="tojava script"
str3="playwright"

console.log(str1.concat(str2).concat(str3))   //welcometojava scriptplaywright  //in string we can not add more than one string in singke brcakrt, it i spossible in array
//console.log(str1.concat(str2,str3)) //this is not possible in struing, it is possible in array
//we can write
console.log(str1+str2+str3) ////welcometojava scriptplaywright