/*An anonymous function is a function that does not have a name
Instead, it is assigned to a variable which acts as its name.

Syntax:

let variable = function(parameters):returntype {
//body
};
variable();
*/

let message = function():string{
    return "Hello world";
}
console.log(message());

// anonymous function with parameter
let addition = function(a:number,b:number,c:number): number{
    return a+b+c;
}
console.log(addition(1,2,4));

//rest parameters
let addArrayItems = function(...nums:number[]):number
{
    let sum=0;
    let i=0;
    for(i=0;i<nums.length;i++)
    {
        sum = sum +nums[i];
    }
    return sum;
}
let arr : number[] = [10,20,30,40,50];
console.log(addArrayItems(...arr));

//Optional parameters
let displaydetails = function(name : string,email? : string) : void{
    console.log("Name : "+ name);
    console.log("email : "+ email);
}
displaydetails("Tulika","tulika@gmail.com");
displaydetails("Tushar");

//default parameters
let discountamount = function(amount:number,rate:number=0.50):void{
    let calculate = amount * rate;
    console.log("Discount amount: "+calculate);
}
discountamount(1000);
discountamount(1000,0.10);

