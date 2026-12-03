class TestExecutor{

//method overloading, signature

runtest(testname:string):void;
runtest(testname:string, browser:string):void
runtest(testname:string, browser:string, retries:number):void


//implementation

runtest(testname:string, browser?:string, retries?:number){     //no constructo bcs no properties, here methid only initializing va;ue

    console.log(testname)

    if(browser)
    {
        console.log(browser)
    }
    else{
        console.log("default :chrome")
    }

    if(retries!==undefined)
    {
        console.log("retries", retries)
    }

    else{
        console.log("retries", 0)
    }
}

}

//calling

const executor=new TestExecutor()

executor.runtest("login test")
executor.runtest("search test", "firefox")
executor.runtest("payment","chrome", 2)


