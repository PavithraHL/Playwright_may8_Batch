 
 let person={
    firstname:"jhon",
    lastname:"kenedy",
    age:40,
    fullname: function(){
        return (this.firstname +"  "+ this.lastname).toUpperCase();
    }

 }

 //EX1: Adding property

 person.city="delhi"
 console.log(person)

 /*//EX2 : Adding new method to existong object
  person.getage= functoin(){
    return this.age
  }
console.log(person.getage())*/

//EX3: updating
 let person1={
    firstname:"jhon",
    lastname:"kenedy",
    age:40,
    fullname: function(){
        return (this.firstname +"  "+ this.lastname)
    }

 }

 //update
 /*person1.lastname="smith"
 console.log(person1)

 //Ex4: modify the exu=isting method*/

 /*person1.fullname=function(){
        return (this.firstname +"  "+ this.lastname + " " +this.age)

 }

 console.log(person1.fullname())   //jhon  kenedy 40*/


 //EX5 deleten property/method

 delete(person1.age)
 console.log(person1)