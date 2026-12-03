//types(data types)
//type annotations
//type interfence


//TYPES:  declaring variables with types
//syntax:
//let variablename:type =value

let score:number=2345;
let isdone:boolean=true;
let person_name:string="jhon";



//TYPE ANNOTATION:
//explicitly specifying the data type using ':'

let person_age:number=45;    //variable annotating with number type



/*function greet(name,age){       //bth string and number assigned , error   

    return `hell, ${name} you are ${age} years old`
}

console.log(greet("jhon",67))*/



//function parameter annotation and return type annotation
function greet(name:string,age:number) :string

{       

    return `hell, ${name} you are ${age} years old`
}

console.log(greet("jhon",67))


//object type annotation

let user: {name:string, age:number}={name:"jhon", age:70}
console.log(user)


//array annotation

let number:number[]=[1,2,3]   //allowed only numbrer
//let number1:number[]=[1,2,"tree"]    //number type, it allowed only number, so error

let mixed:(number | string)[]=[1,2,"jhon","smit"]    //number and string can added using or(|) operator

//TYPE INFERENCE--TYpe script automatically guess the data type if we dont annotate it

let message="welcome"    //it automatically guess  --ts infers(teats)  message as string
let num=34  //ts infers num as a number

//message=454  //giving error , bcs it is number



 