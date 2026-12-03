  
  //An interface is  typescript y

//example  regular properties

interface person{
    name:string   //name and age are --properties
    age:number
}


let student:person={     //values assigned to properties
    name:"jhon",
    age:23
}

console.log(student)   //  { name: 'jhon', age: 23 }

//Example 2 optional properti

interface Employee{

    id:number,
    name:string,
    department?:string  ///optional propertu
}

let emp:Employee={
    id:101,
    name:"smith",
    //department:"account"
}

//console.log(emp)
console.log(emp.id, emp.name,emp.department) // 101 smith undefined --here department is not assigned(commneted), so it is undefined


//Example 3 Read only properties --not allowed for modification

interface  book{
    readonly isbn:string,
    title:string,
    display():void;       //interface  allows to cretae only abstract method
}

let mybook:book={

    isbn:"123isbn",
    title:"learntypescript",

    display(){
        console.log(mybook.isbn, mybook.title)
    }

}

mybook.title="learning javascript"  //we can change it, bcs normal property
//mybook.isbn="43554"   //ccan not change bcs, it is readonly property

console.log(mybook.isbn, mybook.title)
 mybook.display()



 //example 4  Extending interfaces
 

 interface Animal{
    name:string
 }

 interface Dog extends Animal {
    color:string
 }

 //create object using interface structure Dog
 let mydog:Dog={
    name:"buddu",
    color:"black"
 }
 console.log(mydog)   //{ name: 'buddu', color: 'black' }