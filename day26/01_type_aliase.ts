
/*

syntax:
type alias=existing tye

*/

//Example 1: 

/*
let username:string
username="jhon"


type username=string
type Age=number
type isactive=boolean


let myname:username ="jhon"   //here usermane is alias for string, so here we user username instead of string
let myage:Age=32
let activestatus:isactive=true

console.log(myname,myage,activestatus)


//Example 2
type user={name:string, age:number, isactive:boolean}

let myuser:user={name:"jhon", age:23, isactive:true}
console.log(myuser)


//EXample 3 Union type
type ID=string|number

let userid1:ID=101
let userid2:ID="Empl101"

//Example 4 intersection type

type personalinfo={name:string}
type jobinfo={role:string}

type candidate=personalinfo | jobinfo

let emp:candidate={name:"jhon",role:"engineer"}
console.log(emp)

*/
//Example 5 union + intersection types
type admin={
    name:string,
    previlageinfo:string[]

}

type Normaluser={name:string, 
    startdate:Date}

    //type employee=admin|Normaluser   //union
    // let myemp:employee={name:"denny",previlageinfo:["adminstration"]}
    //let myemp:employee={name:"smith",previlageinfo:["admistration","pro"],startdate:new Date()}
   // console.log(myemp)

  //admin+userid
   type userid={id:number}

   type employee=(admin|Normaluser) & userid

   let emp1:employee={name:"kumar", previlageinfo:["ingo"],id:12}
   console.log(emp1)

   //normaluser+userid

   let emp2:employee={name:"king",id:89,startdate:new Date()}
   console.log(emp2)
