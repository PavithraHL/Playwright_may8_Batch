/*
//primitive data tyepes

number --->integers and decimals
string--->text
boolean-->true/false
null --->intentional empty value
undefined ---variable declared but not assigned any values
any  ----allows any type(avoid using)
union ---multiple SVGUnitTypes(string |number)
void---no return value (functions)


NON PRIMITIVE TypeErrorArray
Functions
class
Interface
*/
/*
//1. Number 
let age2:number=25;
let price:number=19.99;
console.log(age2,price)


//string
let firstname:string="pavithra"
console.log(`${firstname}`)

//boolean

let isadmin:boolean=true;
console.log(isadmin)

//null
let emptyvalue:null=null;
console.log(emptyvalue)

//undefined

let dob:undefined=undefined
console.log(dob)


//Any(never used in real project in real project)

let data:any="wel";    //string
console.log("the value is" , data)  //100
console.log(typeof(data))

data=100;             //it is taking number--looses type safety
console.log(data)
console.log(typeof(data))

data=true                    // it is taking boolean --looses type safety
console.log(data)  */


//union    ---combination of multiple types
let last_name: number | string |null




last_name=234
console.log(last_name)
console.log(typeof(last_name))


last_name="emp12" 
console.log(last_name)                 //emp12
console.log(typeof(last_name))        //type is string  , it is considered latest type


last_name=null        
console.log(last_name)    //null


//void type--used for function when , function is not return any value)

function test():void{
    console.log("am test")
}