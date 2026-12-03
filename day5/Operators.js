//1 Arithmetic operators
//+, -,*,/ %,**

//let a=10
//let b=2

let a=10, b=2
console.log(a+b)

let diff=10-2
let mult=10*2
let div=10/2
let mod=10%2
let p=10**2

/*console.log(diff)
console.log(mult)
console.log(div)
console.log(mod)
console.log(p)
//or*/
console.log(diff,mult,div,mod,p)


//2. Assignment operators
//= ,+=, -=, *=,  /=,  %=,  **=

let a=10
let b=2


console.log(a+=b)
console.log(a-=b)
console.log(a*=b)
console.log(a/=b)
console.log(a%=b)
console.log(a**=b)

//3. Relational operators
//<,>,<=,>=,==,!=,===

//===(strict equality)

a=10
b=20
console.log(a>b)  //false
console.log(a<b)    //true

console.log(a<=b)   //true  
console.log(a>=b)   //false

console.log(a!=b)  //true

console.log(a==b)   //true
console.log(a===b)   //true

//== (equality)   vs   ===(strict equality)

let num1=10
let num2="10"
console.log(num1==num2)   //true  it just compare the values, not data typpes

console.log(num1===num2)   ///false, it compaeres both values and types also. 

//4. Logical operator
//  && || !

let b1=true, b2=false
console.log(b1&&b2)
console.log(b1||b2)
console.log(!b2)
console.log(!b1)

//mixing of logical and relational operators

console.log(20>10)  //trye
console.log(10>2)   /true
console.log(20>5 && 10>2)  //true
console.log(20>5 ||10>2)


//5.comma operator

let n1,n2
let res=(n1=1,n2=2,n1+n2)
console.log(res)

let x,y
res=(x="welcome", y="js", x+y)  //let already declared in the above ex, so again not declared. if we declare it it is consiered as re dclaration
console.log(res)

res=(1,2,3)
console.log(res)   //3, bcs it gies right most value 

res=(a=1, b=2,3)
console.log(res)  

//6, nullish coaliscing operator

//  ??

let model=null
let val=model ??  "marithi"
console.log(val)


let model1="hyndai"
let val1=model1??  "marithi"
console.log(val1)


function sum(x,y){

    console.log(x+y)
}
sum(10,2)    //12


function sum(x,y){

    console.log(x+y)
}
sum(10)    //12    //NaN  Bcs there is no y value



function sum(x,y){

    console.log(x+y)
}
sum(10,null)    //10  null is default value , so 10 is output
