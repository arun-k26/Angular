interface Address {
    street: string;
    city: string;
    state: string;
    pin: string;
}

class Employee {
    address: Address;

    constructor(address: Address) {
        this.address = address;
    }
}

let divya = new Employee({ street: "ABC", city: "Chennai", state: "Tamil Nadu", pin: "600056" });
console.log(divya);



export interface User {
    name: string,
    age?: string,
    id: number,
    email: string
}

let user: User = { name: "Divya", id: 16, email: "" };


interface Employees extends User {
    salary: number;
}

let emp: Employees = { name: "Divya", id: 6, email: "arundivy@gmail.com", salary: 10000 };
console.log(emp);

export interface Login {
    login() : User;
}

// Refer Ch_4_Classes.ts for the export and import of interface

// Object Destructuring

let {name : userName, email : userLogin, id : srl_no} : User = {name : "Divya", id : 11, email : "divyaArun@gmail.com"};
console.log("Object Destructuring : " + userName);
console.log("Object Destructuring : " + srl_no);
console.log("Email : " + userLogin);


// Array Destructuring

let [user1, user2, ...User3] : User[] = [
                                    {name : "Arun", id : 25, email : "arunDivya@gmail.com"},
                                    {name : "Divya", id : 26, email : "divyaArun@gmail.com"},
                                    {name : "Pramish", id : 7, email : "arunPramish@gmail.com"},
                                    {name : "Rithish", id : 5, email : "arunRithish@gmail.com"}
                            ];
console.log("Array Destructuring user1 : " + user1);
console.log("Array Destructuring user2 : " + user2);

console.log(user1);
console.log(user2);
console.log(User3);