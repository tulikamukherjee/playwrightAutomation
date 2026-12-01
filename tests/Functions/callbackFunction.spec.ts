/* Callback funtion is a function which is passed as an argument to aother function and executed later.*/


//Example 1:
function displayCallback(Funmessage:string,callbackExample: (message:string) =>void)
{
    console.log(Funmessage);
    callbackExample("Inside callback function");
}
//callback function
function callbackfun(Callbackmessage:string):void{
    console.log(Callbackmessage);
}
displayCallback("Inside normal function",callbackfun);

//Example 2:

function additionFun(a:number,b:number,callbackResult:(result:number)=>void)
{
     let val = a+b;
     callbackResult(val);
}

//callback function
function printaddition(result:number): void{
    console.log(result);
}

additionFun(12,20,printaddition);