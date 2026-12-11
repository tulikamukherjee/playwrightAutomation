"use strict";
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
console.log(typeof employee);
