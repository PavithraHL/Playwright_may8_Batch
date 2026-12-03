
//A class is a blueprint to create objects.
//It contains properties, methods and constructors.


class Student{

    studentID:number
    name:string
    email:string


    constructor(id:number, name:string,email:string)
    
    {
       this.studentID=id
       this.name=name
       this.email=email
    }


    display(){
    console.log( this.studentID)
    console.log( this.name)
    console.log( this.email)


            }
        }
let stu1=new Student(101,"jhon","abc@gmail.com")

stu1.display()

let stu2=new Student(102,"smith","xyz@gmail.com")
stu2.display()
    






