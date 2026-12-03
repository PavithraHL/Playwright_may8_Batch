/***Re-decalaration***/

//var allows re-declarion
//let and const - not allows re-declaration

//example 1: var allows re-declaration

var city="delhi"
var city="hydrabad" 
console.log(city)  // error, identifier city has already declared  , //var allows re-declaration, which can lead to accidental over

//Example 2: let (not allowed re-declaration)

let country="india"
let country="hyd"
console.log(country)   //error, country city has already declared 

//Example 2: const (not allowed re-declaration)

const planet="earth"
const planet="mars"
console.log(planet)   // error, identifier planet has already declared 