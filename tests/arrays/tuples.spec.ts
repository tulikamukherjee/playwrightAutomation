/*
A tuple is a fixed length array where each element will have its type.
It helps to store multiple data type fields togeather
*/

//Tuple with 2 values
let person:[string,number] = ["Tulika",101];
console.log(person);

//Tuple with multiple values
let data : [number,string,number,boolean]=[101,"Tulika",987098751,true];
console.log(data);

//printing values using for loop
for(let i=0;i<data.length;i++)
{
    console.log(data[i]);
}
//for...in loop
console.log("Inside for...in loop: ")
for(let i in data)
{
    console.log(data[i]);
}

//for..of loop
console.log("Inside for...of loop: ")
for(let value of data)
{
    console.log(value);
}

//Array of tuples
console.log("Array of tuples");
let employee:[number,string][]=[[101,"Sneha"],[102,"Soham"]];
console.log("Length of array of tuples: "+employee.length)
let tupleVal = employee[0];
console.log(tupleVal[0]);
console.log(tupleVal[1]);
