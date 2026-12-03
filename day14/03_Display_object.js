let car={
    Brand:"Toyota",    //here  brand is a key, and Toyota is value
    Mode:"Carmy",
    year:2005,
    color:"yellow"
    }


//EX1 : Iterating object using loop statement
//for in loop

for(let k in car){
    console.log(k+  " :" + car[k])       //
}
/*out put:
 Brand :Toyota
Mode :Carmy
year :2005
color :yellow*/   // here k is variable that stores data, 


//EX2:  Captire only keys from an object

let car={
    Brand:"Toyota",    //here  brand is a key, and Toyota is value
    Mode:"Carmy",
    year:2005,
    color:"yellow"
    }

   /* let car_keys=Object.keys(car)
    console.log(car_keys)       //retirns array of keys //[ 'Brand', 'Mode', 'year', 'color' ]

//EX 3: Capture obly values
    let car_values=Object.values(car)

    console.log(car_values)    // returns array of values //[ 'Toyota', 'Carmy', 2005, 'yellow' ]

//EX 4: Capture key an dvalues using Object.entries()*/

console.log(Object.entries(car))      //entries() method returns nested array output
/*output: [
  [ 'Brand', 'Toyota' ],
  [ 'Mode', 'Carmy' ],
  [ 'year', 2005 ],
  [ 'color', 'yellow' ]
]    
*/
//EX5 : get the length of the keys in objectt(how many keys are there)

let fruits={

    banana:300,
    pappaya:200,
    mango:100
}

let fruitskey=Object.keys(fruits)
console.log(fruitskey)        //[ 'banana', 'pappaya', 'mango' ]
console.log(fruitskey.length)   //3


