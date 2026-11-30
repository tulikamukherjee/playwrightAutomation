/* Lambda functions are consise representation of anonymous functions.
They are also callled as arror functions.
=>  this is called as goes to operator.

Syntax:
let variable = (parameters)=>
{
}
variable();  */

// 1. no return and no parameter
let displayMessage = ():void=>{
    console.log("Hello");
};
displayMessage();

//2. function with paramenters and return type
let lambdaAdditon = (a:number,b:number) =>
{
  return a+b;
};
console.log(lambdaAdditon(10,67));

//3. with Implicit return
let multiply = (a:number,b:number)=>a*b;
console.log(multiply(10,20));

//4. With Optional parameters
let displayValue = (name:string,email?:string) : void =>{
    console.log("Name: "+name);
    if(email!=undefined)
    {
        console.log("EmailId: "+email);
    }
};
displayValue("Tulika","tulika@gmail.com");
displayValue("Tushar");

//5.With default parameters
let discount = (amount:number,rate:number=0.50):void=>
{
    let calculate = amount * rate;
    console.log("Discount amount: "+calculate);
}
discount(1000);
discount(1000,0.10);

//6. rest parameters
let arrDisplay = (...names:string[]):void=>
{
    let i;
    for(i=0;i<names.length;i++)
    {
        console.log(names[i]);
    }
}
let namesArr : string[] = ["Tulika","Tushar","Sneha"];
arrDisplay(...namesArr);
