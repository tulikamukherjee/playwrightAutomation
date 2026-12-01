"use strict";
/*
Function with same name but different signature is called method overlaoding
Below are the steps to create function overlaoding:

step 1 : signature of the functions
  step 2 : implement a function
  step 3 : calling function
  */
function getInfo(param) {
    if (typeof param === "number") {
        return "paramter is a number";
    }
    else {
        return "paramter is a string";
    }
}
console.log(getInfo(10));
console.log(getInfo("Tulika"));
function addingNumbers(a, b, c) {
    if (typeof c == "number") {
        return a + b + c;
    }
    else {
        return a + b;
    }
}
console.log(addingNumbers(10, 20));
console.log(addingNumbers(1, 2, 3));
function returnValue(a) {
    if (typeof a === "string") {
        return "It is a string";
    }
    else {
        return "It is a number";
    }
}
console.log(returnValue("tulika"));
console.log(returnValue(10));
