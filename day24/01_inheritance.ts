

//inheritance
//a class can reuse the properties of another class
//



class Car{


    name: string
    color:string
    model: string

    constructor(name:string, color:string,model:string){
        this.name=name
        this.color=color
        this.model=model

    }


    start(){

        console.log("car started")
    }

    stop(){console.log("car stopped")

    }

    displayinfo(){
console.log(`name: ${this.name},colo:${this.color},model:${this.model}` )

    }
}

class Honda extends Car{

year:number


constructor(name:string, color:string,model:string,year:number){
    super(name,color,model)   //we are passing data to parent class
    this.year=year
}

override start(): void {
    console.log("start honda vehicle")
}
yom()
{
console.log(`name: ${this.name},colo:${this.color},model:${this.model},year:${this.year}`)

}
}

let honda=new Honda("toyota", "yello","toyoto hundai",2024)

honda.displayinfo()
honda.yom() 
honda.start()
honda.stop()