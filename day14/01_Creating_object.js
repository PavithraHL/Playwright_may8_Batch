//objects are variable, that can store both values(properties) and function(methods)
//values are stored as key:value pair , is called properties.
//functions are  stored as key:function( pairs called methods)

//method 1 : create an empty object after add properties

let person={}   //this is object created

person.firstname="pavithra"    //add properties 
person.lastname="HL"
person.age=32

console.log(person)   //{ firstname: 'pavithra', lastname: 'HL', age: 32 }

//methods 2: create an object woth properties   (preferred )
let person={

    firstname:"pavithra",
    lastname:"HL",
    AGE:33,
    Eyecolor:"brown"

    }
    console.log(person)    //{ firstname: 'pavithra', lastname: 'HL', AGE: 33, Eyecolor: 'brown' }
    
