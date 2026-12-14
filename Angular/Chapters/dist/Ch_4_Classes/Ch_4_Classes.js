"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
    ! meaning :
    I know this property is not initialized right now, but I will take responsibility for initializing it before using it. Do not raise
    an initialization error.
*/
class Employee {
    id;
    name;
    address;
}
let arun = new Employee();
arun.id = 1;
arun.name = 'DIVYA';
arun.address = "No 9, temple street";
console.log(arun);
// OUTPUT : Employee { id: 1, name: 'DIVYA', address: 'No 9, temple street' }
class Divya {
    // private id :  number;
    #id;
    name;
    address;
    static getEmpCount() {
        return 50;
    }
    constructor(id, name, address) {
        this.#id = id;
        this.name = name;
        this.address = address;
    }
    getNameWithAddress() {
        // return this.name + "   " + this.address;
        return `${this.name}  stays at ${this.address}`;
    }
    // GETTER AND SETTER
    set empId(id) {
        this.#id = id;
    }
    get empId() {
        return this.#id;
    }
}
let divya = new Divya(1, "DIVYA", "No, sendhurpuram, Kattuppak,");
console.log("divya : " + divya);
console.log(divya);
divya.empId = 100;
console.log("GETTER : " + divya.empId);
let Bharathi = divya.getNameWithAddress();
console.log("Bharathi : " + Bharathi);
/*

    MEMBER VISIBILITY :
        Means access modifiers in JAVA like the same here we have private this will be use only within the classes outside the class we can't
        use it.

        you can declare a private, protected variable by two ways : 1. private id : number;        2. #id : number;

*/
// console.log(divya.id);  // This will throw error due to private variable.
// PROTECTED 
class Arun extends Divya {
    constructor(id, name, address) {
        super(id, name, address);
    }
    getNameWithAddress() {
        // return this.name + "   " + this.address;
        return `${this.name}  stays at ${this.address}`;
    }
}
let arun1 = new Arun(2, "Arunachalam", "DivyaBharathi");
console.log(arun1.getNameWithAddress());
/*

    STATIC : Without creatinga instance you can directly call that method or function.

*/
console.log(Divya.getEmpCount());
class Employees {
    login() {
        console.log("Employees implemented Login");
        return { name: "Divya", id: 16, email: "" };
    }
}
let emp1 = new Employees().login();
console.log("emp1 : " + emp1);
//# sourceMappingURL=Ch_4_Classes.js.map