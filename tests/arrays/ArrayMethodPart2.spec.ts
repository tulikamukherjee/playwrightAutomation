// foreach(), map(), reduce(), some(), every()

/* 1. foreach(): Executes a function once for each array element
Takes function as a parameter
Syntax: array.forEach(function(currentvalue,index,array){code})

currentvalue: current element of array.
index(optional) : index of the current element being processed in the array.
array(optional) : array which the current element belongs to. 
*/

let fruits : string[] =['apple','banana','kiwi','orange','mango'];
fruits.forEach(function(index,element)
{
    console.log(`${index}` ,`${element}`);
})
fruits.forEach(function(element)
{
    console.log(element.toUpperCase());
});


/* 2. map() : Creates a new array with result of calling the function on every element of an arra
it takes function as a parameter
returns same number of elements that we have in original way
Syntax: array.map(function(currentvalue,index,array){})
*/
let num:number[] = [8,7,9,1,2,6];
console.log("map() to square each element of array");
let numSquare = num.map(function(element)
{
    return(element*element);
})
console.log(numSquare);

/* 3. filter() : creates a new array with all elements which satisfy the function condition
*/
console.log("filter() to printonly even numbers from num array");
let numEven = num.filter((element)=>element%2==0);
console.log(numEven);

/* 4. reduce() - Applies a function on every element of an array and returns a single value.
Syntax: array.reduce(function(accumulator, currentvalue, index, array{}))

accumulator: accumulated value from previous iteration
currentValue : current element being processed
*/
let total = 0;
let reduceToSum = num.reduce((total,element)=>total+element);
console.log("sum of array element ",reduceToSum);

/* 5. some() - checks if any element satisfies a condition
returns true if at least 1 element passes the condition else false
*/
let ifEven = num.some((element)=>element%2==0);
console.log("Is there any element even in the array: ",ifEven);

