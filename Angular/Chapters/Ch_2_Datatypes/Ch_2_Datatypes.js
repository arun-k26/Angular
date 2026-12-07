"use strict";
/*


In this we are going to learn about DATATYPE of Typescript, TypeInterface, Union and Intersection Types, Generics and Literal Types.


                                        DATATYPES :
                                            1. String               2. Number               3. Boolean
                                            4. Array                5. Enum                 6. Tuple
                                            7. Any                  8. VOID                 9. Never


 */
Object.defineProperty(exports, "__esModule", { value: true });
let arun = 'Divya';
/*

    let arun = 'Divya';
    How typescript know that this is a string datatype. This is where type inference is coming. Typescript has the ability to determine the
    type from the value which is being assigned. This is not recommend in the large scale of development. So use the typescript datatype to
    assign the value.

*/
let arunachalam;
arunachalam = 'Divya';
let upper = arunachalam.toUpperCase();
console.log(upper);
/* For compilation of the Typescript file using command : tsc
For execute the compiled Typescript file using command : node fileName


As i said node can be used to run your code. becasuse node provide the runtime environment for executing
typescript */
let age = 25;
age = 25.8;
let dob = "25";
let result = parseFloat(dob);
console.log(result);
/*
    While initializing BOOLEAN you should be assign a value as true or false. If you dont mention means it will throw UNDEFINED error.
    Because, typescript converting as javascript so even in javascript itself there is no default value for boolean so it will throw
    error.
*/
let isValid = false;
console.log(isValid);
/*
    
    ARRAYS :
    let empList = [];   // This is the syntax for the array in JAVASCRIPT.
    In typescript you can declare a variable as an array of some datatypes.

*/
let empList;
// empList = ["senthil", "guna", "velu", "thmabi", 2];     // THis has an error because my array is an string but we are trying to add number.   
empList = ["senthil", "guna", "velu", "thmabi"];
/*
    Generics : let numList : Array<number>;
*/
let numList;
numList = [1, 2, 3, 4, 5];
let results = numList.filter((num) => num > 2);
let num = numList.find((num) => num === 2);
let redu = numList.reduce((acc, num) => acc + num); // It is working like fibonacci series 
console.log('results ' + results);
console.log('num : ' + num);
console.log('reduce : ' + redu);
/*
    ENUM : Enum is default value or like constants like if Everyweek has 7 days Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
    SO like this will not change everytime like this we are using ENUM. Once the code is compiled in PRODUCTION We should not change the enum.
    So how to take care of it. Typescript declares ENUM as constant.
*/
var color;
(function (color) {
    color[color["Red"] = 0] = "Red";
    color[color["Green"] = 1] = "Green";
    color[color["Blue"] = 2] = "Blue";
})(color || (color = {}));
;
let c = color.Blue;
/*
    TUPLE : Array is a single datatype can store multiple values. But TUPLE is mutil datatype array can store multiple values.
*/
let swapNum;
function swapNumbers(num1, num2, num3) {
    return [num1, num2, num3];
}
swapNum = swapNumbers(10, 21, "Aruna");
swapNum[0];
swapNum[1];
console.log(swapNum);
/* ANY DATATYPE can hold any type value in it like strings, number, etc .
    and try to avoid ANY datatype in your code base.
*/
let dept = "Divya";
console.log("dept : " + dept);
dept = 26;
console.log("dept : " + dept);
// DATA TYPE VOID AND NEVER WILL CONTINUE IN NEXT CONTINUE
//# sourceMappingURL=Ch_2_Datatypes.js.map