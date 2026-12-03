"use strict";
/*
A tuple is a fixed length array where each element will have its type.
It helps to store multiple data type fields togeather
*/
//Tuple with 2 values
let person = ["Tulika", 101];
console.log(person);
//Tuple with multiple values
let data = [101, "Tulika", 987098751, true];
console.log(data);
//printing values using for loop
for (let i = 0; i < data.length; i++) {
    console.log(data[i]);
}
