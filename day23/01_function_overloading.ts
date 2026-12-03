/*

1. overloading with different parameter
2. overloading with different number of parameters
3. Overload with differe  return types


3 stepps:

1. signatures
2. implement
3. call/use
*/

//1. overloading with different parameter

//example 1

/*
//signature
function display(value: string): string
function display(value:number):string
function display(value:boolean):string

//implementation

function display(value:string | number |boolean):string{
    return `value is, ${value}`
    
}


//Calling

console.log(display("hello world"))

console.log(display(100))
console.log(display(true))


//NOTE TO RUN WITH NEW TERMINAL: type tsx space in the double coat enter the path
// ex:     tsx "put the path"     */

//Example 2
/*
//signatiure
function findelement(lacator:string):string
function  findelement(locator:{id:string, xpath?:string}):string

//implementation
function findelement(locator:any):string{

    if(typeof locator==="string")
    {
        return `locator is,  ${locator}`
    }
    else if(locator.id){
        return `locator is,  ${locator.id}`

    }
    else if(locator.xpath){
        return `locator is,  ${locator.xpath}`

}
return "invalid locator"

    }
//calling
console.log(findelement("hi"))
console.log(findelement({id:"username"}))
*/


//2. overloading with different number of parameters
/*
//signature
function login1(username:string,password:string):string
function login1(username:string,password:string, otp:number):string

//imple

function login1(username: string, password:string, otp?:number){
    if(otp){

        return `login with otp: ${username}`
        }
        else
        {
            return `login without otp:${username}`
        }

}

console.log(login1("admin", "admin123"))
console.log(login1("admin", "admin123",1234))

*/

// Overload with differe  return types 

function processinput(input:string):string
function processinput(input:number):number


function processinput(input:string|number):string |number{
    if(typeof input==="string")
    {
            return input.toUpperCase()
    }

    else
    {
        return input*2
    }

}

console.log(processinput("wer"))
console.log(processinput(3243))