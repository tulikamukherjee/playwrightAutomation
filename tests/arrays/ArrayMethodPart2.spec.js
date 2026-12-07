"use strict";
// foreach(), map(), reduce(), some(), every()
/* foreach(): Executes a function once for each array element
Takes function as a parameter
Syntax: array.forEach(function(currentvalue,index,array){code})

currentvalue: current element of array.
index(optional) : index of the current element being processed in the array.
array(optional) : array which the current element belongs to.
*/
let fruits = ['apple', 'banana', 'kiwi', 'orange', 'mango'];
fruits.forEach(function (element, index) {
    console.log('${index}', '${element}');
});
