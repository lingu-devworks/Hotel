"use strict";
//primitive type
let username = "Spoidy";
let age = 29;
console.log(username);
console.log(age);
//array
var mark = [52, 33, 90, 84];
console.log(mark);
//tuples type
var player = ["Hardik", 33, "Rohit"];
console.log(player);
//enum types
var purchase;
(function (purchase) {
    purchase[purchase["apple"] = 25] = "apple";
    purchase[purchase["orange"] = 35] = "orange";
    purchase[purchase["tea"] = 12] = "tea";
})(purchase || (purchase = {}));
console.log(purchase);
//typesof
function printvalue(value) {
    if (typeof value === "string") {
        console.log("name", value.toUpperCase());
    }
    else {
        console.log("age", value * 2);
    }
}
printvalue("sachin");
printvalue(5);
const carname = "Lamborgini Urus";
const caryear = 2025;
const car2 = {
    name: carname,
    year: caryear
};
console.log(car2);
const square1 = {
    height: 25,
    width: 15
};
console.log(square1);
//optional parameter
function sum(x, y, z) {
    return x + y * (z || 3);
}
console.log(sum(2, 10));
