//1. number

let positivenumber=20
//let negativenumber=-8
//let zerovlaue=0

console.log(positivenumber)   //20
console.log(typeof positivenumber)   //number---type of will give type of value

//decimal number
let discountprice=2.16
console.log(discountprice)   //2.16

//Even though , it we written 200.00 , javascrpt treats as 200, it trimm the .00
let pricevalue=200.00
console.log(pricevalue)  //200


//Different number formats
//hexadecimal
let hexadecimal=0xFF   //0xFF equals to 255 in deciaml number sysytem
console.log(hexadecimal)     //255

//binary
let binary=0b1010
console.log(binary)  //10

//octal number
let octal=0o77
console.log(octal)  //63

/// 2. bigint
let big=556676778789898987n
console.log(big)          //556676778789898987n
console.log(typeof big)   //bigint

//precision
let precision=12.67687879878798798789   //it considerdd upto 15 digits only after decimal
console.log(precision)


//let precision1=12.67687879878798798789909n   // invalid bigint considerd only integer, not decimal
console.log(precision1)

//3. Boolean

let status=true
console.log(status)       //true

let status1=false
console.log(status1)    //false

console.log(typeof status)   //boolean


//4. STRING
//used to store text
//double coat
let name="welcome"
console.log(name)

//single coat
let name1='welcome'
console.log(name)

//He said "hi"

//let greet="he said "hi""  //invalid double coat inside double coat NOT allowd
//let greet='he said 'hi''  //invalid single coat inside sngle coat NOT allowd

let greet="he said 'hi'"   //VALID
console.log(greet)       //he said 'hi'

//backtickt

let greet1= `welcom
to jva
script`
console.log(greet1)


/*\\----is used to file Path



*/


//5 OBJECT

let person={
    name:"pavithra",
    age:32,
    salary:90000

}
console.log(person)     //{ name: 'pavithra', age: 32, salary: 90000 }
console.log(typeof person)    //object


//to print only name
console.log(person.name)


//6.UNDEFINED, variable declared but no value is assigned
let user1
console.log(user1)

let user={age:40}
console.log(user.name) //undefined bcs name is not there

//7.NULL

let selectuser=null
console.log(selectuser)    //null
console.log(typeof selectuser)    // object , actually this is null, but output is object. this is known as javacript quirk

//
let user={user:30}
console.log(user.name)  //undefined

function greet(name,age)
{
    console.log(age)
}

greet("jhon")   //undefined bcs age is not declared so

function greet(name,age)
{
    console.log(name)
}

greet("jhon")    //jhon

let colors=["red", "green", "yellow"]
console.log(colors[5])   //undefined bcs [5]index is not there