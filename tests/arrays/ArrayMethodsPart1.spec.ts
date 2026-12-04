
let numbers : number[] = [10,20,89,7,66];
let concatNumbers: number[] = [1,2,3];

// length - its an attribute(not a method)
console.log("Array length: "+numbers.length);//Array length

//For adding single or multiple array use, .push method. It will add elements at end
console.log("array after adding elements: ");
numbers.push(100);
numbers.push(12,10,8);
console.log(numbers);

// for removing last element from array, use pop method
console.log("Array after removing elements: ");
numbers.pop();
console.log(numbers);

//for removing first element from array, use shift method
console.log("Array after removing first element using shift method ");
numbers.shift();
console.log(numbers);

//for adding elements in beginning of an array use unshift()
console.log("After adding 2 values in beginning of the array using unshift method")
numbers.unshift(88,89);
console.log(numbers);

// combine arrays using concat method. all arrays should be of same data type
let combinedArray = numbers.concat(concatNumbers);
console.log("Combined array: " +combinedArray);

//slice() will extract a subset of an array
let extractedArray = numbers.slice(0,5);// will extract values from index 0 to index 5
console.log("Sliced array: "+extractedArray);

//splices method adds or removes elements from an array 
//syntax: array.splice(start,deletecount, item1,.....itemN)
let removedElements = numbers.splice(0,3);
console.log("Array of removed elements using splice: "+removedElements);
console.log("Array after removing elements using splice: "+numbers);

//to replace values [1,2,3]
concatNumbers.splice(1,2,10,11);
console.log("After replacing values using splice : ",concatNumbers);// replace 1 and 2 index number elements with 10 and 11

//indexOf() finds index of an element in array. if not found, it returns -1
//syntax: array.indexOf(searchElement) or array.indexOf(searchElement, starting index)

console.log("Index of element 10 : "+concatNumbers.indexOf(10));//[ 89, 7, 66, 100, 12, 10 ]
console.log("search 89 from numbers array from 2nd index onwards : ",numbers.indexOf(100,2));

//includes() helps to verify weather the element is present in the array or not
console.log("Does element 10 is present in concatnumbers array : ",concatNumbers.includes(10));

//toString() converts array into string
let numberString:string = numbers.toString();
console.log("concatnumbers array converted to Tostring ", numberString);