

/*
class: 

3 kinds of properties
1. read only property
2. optional property
3. static methods

2 kinds of methods

1. normal methods(non static method)
2. static method




*/


class TestEngineer{


    readonly empid:number    //read only property , assigned only once
    empname:string              //normal property
    framework?:string         //optional property
    static companyname: string ="ABC SOLUTIONS"

    constructor(empid:number, empname:string,framework:string){
        this.empid=empid
        this.empname=empname
        this.framework=framework
    } 

    display(){
    console.log("emplyoee id is", this.empid)
    console.log("employee name", this.empname)
    if(this.framework)
    {
        console.log("framework", this.framework)

    }
    else
    {
        console.timeLog("no framework is assigned")
    }
    console.log("company name is", TestEngineer.companyname)  
    }



    let tester=new TestEngineer(201,"jhon","playwright")
   console.log(tester.empid)   //201
    console.log(tester.empname)  //jhon
     console.log(tester.framework)  //playwright 
    tester.display()