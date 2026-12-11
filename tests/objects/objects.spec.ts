/*object - object contains variables and method
it is collection of key and value pairs

ways to create objects:
1. Using 'object'type
2. Using inline type 
3. Using type alliases
4. Using classes
*/

/*Object type: directly defines the values for variable 
 */
let employee = {
  name: "Rahul",
  salary: 80000,
  job: "IT",

  getDetails: function () {
    return `${this.name} works in ${this.job} and earns ${this.salary}`;
  }
};
//accessing data and methods using dot notation
console.log("Type of employee: ",typeof employee);
console.log("employee name: ",employee.name);
console.log("employee salary: ",employee.salary);
console.log("Employee details: ",employee.getDetails);

//acceesing object variable and methods using bracket notation
console.log("display employee details using dot notation");
console.log(employee["name"],employee["salary"],employee["job"]);
console.log(employee["getDetails"]());

//Modify a value in object
employee.name = "Tulika";
console.log("Print modified string: ",employee["getDetails"]());

//2. Inline type object : specifying the datatype of variable
let student : {
    name:string,
    age:number,
    grade:string,
    getSummary: ()=>string
} =
{
    name:"Scott",
    age:16,
    grade:"A",
    getSummary: function()
    {
        return `${this.name} is ${this.age} years with scre grade ${this.grade}`;
    }
}
console.log("Print student details: ",student.getSummary());

//3. using 'type' aliases: allows creating a new name for an existing type

type Product={
    bookname:string,
    bookprice:number,
    getInfo: ()=> string
};

let book1:Product={
    bookname : "java",
    bookprice : 4000,
    getInfo:function(){
        return `${this.bookname} costs ${this.bookprice}`;
    }
}
let book2:Product={
    bookname : "learn js",
    bookprice : 900,
    getInfo:function(){
        return `${this.bookname} costs ${this.bookprice}`;
    }
}
console.log(book1.getInfo());
console.log(book2.getInfo());


//4. Intersecting classes 
type Personal = {
    name:string,
    age:number
};
type Contact={
    email:string,
    phone:number
};

type Candidate = Personal & Contact &{
    getContactInfo:()=>string;
}

let candidate:Candidate={
    name:"Scott",
    age:25,
    email:"scott@gmail.com",
    phone: 123456789,
    getContactInfo: function()
    {
        return `${this.name} have age ${this.age} with email id as ${this.email} and contact number as ${this.phone}`
    }
}
console.log(candidate.getContactInfo());

//4. using classes
class Person{
    ssn:string;
    firstName:string;
    lastName:string;

    getFullName():string{
        return `${this.firstName} ${this.lastName}`;
    }
    getDetails():string{
        return `SSN: ${this.ssn}, Name: ${this.getFullName()}`;
    }
    constructor(ssn:string,firstName:string,lastName:string){
    this.ssn = ssn;
    this.firstName = firstName;
    this.lastName = lastName;
  }
}
let person1 = new Person("123456","Jhon","kenedy");
console.log(person1.getDetails());
let person2 = new Person("18887766","Jhony","Lever");
console.log(person2.getDetails());

