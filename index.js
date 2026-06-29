"use strict";
const personName = "KUMAR";
const personAge = 21;
const personDOB = 22 / 12 / 2004;
const personMobileNumber = 8072243264;
const personAddress = "Sowdamman Madaththu Street, Thonugal, Virudhunagar";
const personPincode = 626104;
const person2 = {
    name: personName,
    age: personAge,
    DOB: personDOB,
    MobileNumber: personMobileNumber,
    Address: personAddress,
    Pincode: personPincode
};
console.log(person2);
//optional parameter
function sum(a, b, c, d, e) {
    return a + b + c * (d || 2) + (e || 5);
}
console.log(sum(5, 3, 8));
//classes
class ben {
    name;
    constructor(name) {
        this.name = name;
    }
    getname() {
        return this.name;
    }
}
const Ben1 = new ben("kumar");
console.log(Ben1.getname());
//classes
class cricket {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getname() {
        return this.name;
    }
    player() {
        return this.age;
    }
}
const cricket1 = new cricket("Hardik", 33);
console.log(cricket1.getname());
const cricket2 = new cricket("Hardik", 33);
console.log(cricket1.player());
//Basic generic function
function players(value) {
    return value;
}
console.log(players("Hardik"));
console.log(players((32)));
console.log(players("Virat"));
console.log(players((37)));
console.log(players("Rohit"));
console.log(players((38)));
console.log(players("Steyn"));
console.log(players((42)));
console.log(players("Gayle"));
console.log(players((46)));
const stringbox = { value: "Dravid" };
const numberbox = { value: 20208 };
const booleanbox = { value: false };
const stringbox1 = { value: "KL Rahul" };
const numberbox1 = { value: 7800 };
const booleanbox1 = { value: true };
const stringbox2 = { value: "Steve Smith" };
const numberbox2 = { value: 16300 };
const booleanbox2 = { value: true };
const stringbox3 = { value: "Joe Root" };
const numberbox3 = { value: 20800 };
const booleanbox3 = { value: true };
console.log(stringbox, numberbox, booleanbox, stringbox1, numberbox1, booleanbox1, stringbox2, numberbox2, booleanbox2, stringbox3, numberbox3, booleanbox3);
//namespace
var maths;
(function (maths) {
    function add(x, y) {
        return x + y;
    }
    maths.add = add;
    function sub(x, y) {
        return x - y;
    }
    maths.sub = sub;
    function mul(x, y) {
        return x * y;
    }
    maths.mul = mul;
    function div(x, y) {
        return x / y;
    }
    maths.div = div;
    function per(x, y) {
        return x % y;
    }
    maths.per = per;
})(maths || (maths = {}));
let result1 = maths.add(250, 350);
let result2 = maths.sub(600, 366);
let result3 = maths.mul(234, 21);
let result4 = maths.div(4914, 600);
let result5 = maths.per(8.19, 57.1);
console.log("Addition :", result1);
console.log("subtraction :", result2);
console.log("Multiplication :", result3);
console.log("Division :", result4);
console.log("Percentage :", result5);
let x;
let y;
const check = (value) => {
    return typeof value === "number" ? true : false;
};
console.log("name", check(33));
console.log("name", check("Hardik"));
console.log("name", check(45));
const Person1 = {
    name: "lingu"
};
console.log(Person1);
const Person2 = {
    id: 1,
    name: "lingu",
    email: "lingu@gmail.com",
    age: 23
};
console.log(person2);
const Person3 = {
    name: "lingu",
    email: "lingu@gmail.com",
    id: 2
};
console.log(Person3);
const person4 = {
    name: "lingu",
    email: "lingu@gmail.com"
};
console.log(person4);
const person5 = {
    id: 3,
    age: 30
};
console.log(person5);
const player1 = {
    name: "Hardik",
    age: 33
};
console.log(player1);
const Player2 = {
    country: "India",
    name: "Virat",
    runs: 25000,
    age: 36
};
console.log(Player2);
const player3 = {
    name: "Dale Steyn",
    country: "South Africa",
    age: 42
};
console.log(player3);
const player4 = {
    name: "Chris Gayle",
    country: "West Indies"
};
console.log(player4);
const player5 = {
    name: "Ricky Ponting",
    country: "Australia"
};
console.log(player5);
