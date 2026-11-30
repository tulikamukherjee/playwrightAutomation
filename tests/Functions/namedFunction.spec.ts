//function with a name is called as named function.
//Syntax:
//function functionname(parameter):returntype{};
//functionname();

/*1) named function with parameter: functions with parameters*/

function add(x:number,y:number): number
{
    return x+y;
}
console.log(add(4,2));

function substract(x:number,y:number): number
{
    return x-y;
}
console.log(substract(4,2));

/* 2)rest parameters : when parameters are of n numbers*/

function addarray(...nums:number[]):number
{
    let sum=0;
    let i=0;
    for(i=0;i<nums.length;i++)
    {
        sum = sum +nums[i];
    }
    return sum;
}
let numberArray : number[] = [10,20,30,40,50];
console.log(addarray(...numberArray));

/* 3) optional paramenters : use "?" to make a parameter optional */

function display(name : string,email? : string) : void{
    console.log("Name : "+ name);
    console.log("email : "+ email);
}
display("Tulika","tulika@gmail.com");
display("Tushar");

//4. default parameters
function discountCalculate(amount:number,rate:number=0.50):void{
    let calculate = amount * rate;
    console.log("Discount amount: "+calculate);
}
discountCalculate(1000);
discountCalculate(1000,0.10);


