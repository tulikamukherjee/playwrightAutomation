"use strict";
/* Callback funtion is a function which is passed as an argument to aother function and executed later.*/
//Example 1:
function displayCallback(Funmessage, callbackExample) {
    console.log(Funmessage);
    callbackExample("Inside callback function");
}
//callback function
function callbackfun(Callbackmessage) {
    console.log(Callbackmessage);
}
displayCallback("Inside normal function", callbackfun);
//Example 2:
function additionFun(a, b, callbackResult) {
    let val = a + b;
    callbackResult(val);
}
//callback function
function printaddition(result) {
    console.log(result);
}
additionFun(12, 20, printaddition);
