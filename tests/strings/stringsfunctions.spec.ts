/*String is textvalue or combination of character
*/
//String declaration
let str:string="Hi its string example";
console.log(str);

//back tick `: used to retrive the value
let numval:number = 10;
console.log(`Number value : ${numval}`);

//String methods
console.log("To upper case : "+str.toUpperCase());
console.log("Length: "+str.length)
console.log("print character at position 8: "+str.charAt(8));
console.log("substring : "+str.substring(0,6));
console.log("check if string word is present: "+str.includes("string"));//its case sensitive
console.log("Check if the string starts with Hi: "+str.startsWith("Hi"))//returns boolean
console.log("Check if the string ends with example: "+str.endsWith("example"))//returns boolean
console.log("Replace its with there : ",str.replace("its","there"));
let stringwords : string[] = str.split(" ");
console.log("Splitted string : ",stringwords);

//trim(),trimStart(),trimEnd()
let mystring:string = " trim example ";
console.log("trim() ",mystring.trim());
console.log("trimStart():",mystring.trimStart());
console.log("trimEnd():",mystring.trimEnd());

//concat()
let newstring : string = str.concat(mystring);
console.log("Concat example : ",newstring);

// string immutability
let str1 = "welcome ";
let concatStr = str1.concat("playwright with typescript");
console.log(str1);
console.log(concatStr);
