/* 

    Functions can write in different ways. 
    We will see in this lecture for generic functions, Optional Parameters, Required Parameters, Rest Parameters.

*/

// 1. NAME FUNCTION : and VOID DATATYPE EXEPLANATION

// Void means it returns nothing. If you want to access a funtion without a return type then you should use void in your funtion declaration

// function add (num1 : number, num2 : number)  : number{
//     // Due to inference typescript knows the return datatype
//     // return num1 + num2;
//     return num1 + num2;
// }

// add(1, 2);


// 2. ARROW FUNCTION 

// const sub = (num1 : number, num2 : number) =>  num1 = num2;
// console.log("sub : " + sub(3, 2));


// 3. EXPRESSION FUNTION

const multi = (num1 : number, num2 : number) : number => { return num1 * num2 };
console.log("multi : " + multi(2, 3));


// OPTIONAL PARAMETERS 
function add (num1 : number, num2 : number, num3 ?: number)  : number{
    // Now this function looks like method overloading in java like the same way we are using the function with a same name but different 
    // parmeters
    return num3 ? num1 + num2 + num3 : num1 + num2;
}

console.log("add : " + add(1, 2));
console.log("add Optional parameter : " + add(1, 2, 3));


// REQUIRED PARAMETER 

const sub = (num1 : number, num2 : number, num3 = 4) : number =>  num1 - num2 - num3;
console.log("sub Optional Parameter : " + sub(3, 2));


// REST PARAMETERS 
// A Rest Parameter allows a function to accept any number of arguments and collect them into a single array.

function add2 (num1 : number, num2 : number , ...num3 : number[]) {
    return num1 + num2 + num3.reduce((a, b) => a + b, 0);
}

let numbers = [1, 2, 3, 4, 5];
// console.log("Rest Parameters : " + add2(2, 3, ...numbers));  // OUTPUT : 20
                    // OR
console.log("Rest Parameters : " + add2(2, 3, 4, 5, 2));    // OUTPUT : 2 , 3, (4, 5, 2) => 2 + 3 + 11 = 16


/* 
    GENERICS :
        Generics allow us to create reusable functions, classes and interfaces that work with different data types without losing type safety.
        Instead of fixing a particular data type while writing a function, we allow TypeScript to determine the data type when we call the 
        function.
*/

function getItems <Type> (items : Type[]) : Type[] {
    return new Array<Type>().concat(items);
}

let concatNumber = getItems<number>([1, 2, 3, 4, 5]);
let concatString = getItems<string>(["Arun", "Divya", "Arunachalam", "Divya Bharathi", "Pramish", "Rithish"]);
console.log("concatNumber : " + concatNumber);
console.log("concatString : " + concatString);