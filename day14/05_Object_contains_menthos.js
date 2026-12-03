let person={
    firstname:"jhon",
    lastname:"kenedy",
    id:233,
    fullname: function(){
        return (this.firstname + " "+ this.lastname)
    }
}

console.log(person.firstname)   //jhon
console.log(person.fullname())  // jhon kenedy

//console.log(person.fullname)  //  [Function: fullname] ---invalid