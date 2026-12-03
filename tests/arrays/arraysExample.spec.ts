/*
Arrays in typescript
-- An array is a specific type of variable that stores multiple values
-- Values can be same or different datatyes
-- Arrays are declared using '[]' or generic arrays Array<T> type.
-- Arrays are ordered collection of elements and indexing starts from zero
*/


//Approach 1: using leteral
let names:string[]=[];//Array declaration
//Array initialization
names[0] = "Tulika";
names[1] = "Tushar";
names[2] = "Manisha";

/*
else you can do
names :string[]=["Tulika","Tushar","Manisha"];
*/
console.log(names);

//Approach 2 : using generic keyword(Array<T>)
let employeeNames:Array<string>=["Sneha","Pooja","Sonam"];
let empIds:Array<number>=[101,102,108];
let datavalues:Array<string|number>=[101,"Jhon","Manisha",109];
let mixed:Array<any>=["yamini",888, true, null];
console.log(mixed);
console.log(mixed[1]);

//Iterating over an array using a traditional for loop
console.log("Iterating an array");
let i;
for(i=0;i<mixed.length;i++)
{
    console.log(mixed[i]);
}
//Iterating array with for...in loop method
console.log("Inside for...in loop");
for(let i in mixed)
{
    console.log(mixed[i]);
}

//Example 3 : Iterating using using for...of
console.log("Inside for..of loop")
for(let value of mixed)
{
    console.log(value);
}

//Example 4: Passing array in function
function idDetails(arr:number[],input:number):void
{
    let i=0;
   console.log("calling array in function: ", arr);
   for(i=0;i<arr.length;i++)
   {
      if(input===arr[i])
      {
        console.log("ID " + arr[i] + " found");
      }
   }
}
idDetails(empIds,101);

//Example 5: function returning array 

function capitalCase(names:string[]):string[]
{
    for(let i=0;i<names.length;i++)
    {
        names[i] = names[i].toUpperCase();
    }
    return names;
}
let namesConvertedToCapital:string[];
namesConvertedToCapital = capitalCase(employeeNames);
console.log(namesConvertedToCapital);



