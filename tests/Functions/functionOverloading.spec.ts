/*
Function with same name but different signature is called method overlaoding
Below are the steps to create function overlaoding:

step 1 : signature of the functions
  step 2 : implement a function
  step 3 : calling function
  */

  //Example1: different parameter types(data type)
  function getInfo(id:number):string;
  function getInfo(name:string):string;

  function getInfo(param:number|string):string
  {
    if(typeof param==="number")
    {
        return "paramter is a number";
    }
    else{
        return "paramter is a string";
    }
  }
   console.log(getInfo(10));
   console.log(getInfo("Tulika"));

   //Example 2: different number of parameters

   function addingNumbers(a:number,b:number):number;
   function addingNumbers(a:number,b:number,c:number):number;

   function addingNumbers(a:number,b:number,c?:number):number{
       if(typeof c=="number")
       {
        return a+b+c;
       }
       else
       {
        return a+b;
       }
   }
   console.log(addingNumbers(10,20));
   console.log(addingNumbers(1,2,3));

   //Example 3: Different return types

   function returnValue(a:any):string;
   function returnValue(a:any):number;

   function returnValue(a:string|number):string|number{
      if(typeof a === "string")
      {
          return "It is a string";
      }
      else{
        return "It is a number";
      }
   }
   console.log(returnValue("tulika"));
   console.log(returnValue(10));
