

//ex1 : syncronous , executed continously without delay
console.log("one")
console.log("two")    //one, two syncronous


//ex2 : function
function myfunction(){
    console.log("hello")

}

/*myfunction()    //hello     syncronous

//EX3: arrow funvtion
let arrowkey=()=>{

console.log("bye")
}*/
//Put this arrow key in timeout()--to make it asyncronous means delay
console.log("one")
console.log("two")   
setTimeout(()=>{

console.log("bye")      // it take 3 sec delay , then it will execute.
},3000)

console.log("five")
console.log("six")   

/*output is
one
two
five
six
bye*/