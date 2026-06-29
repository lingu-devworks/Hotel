//primitive type
let username:string="Spoidy";
let age:number=29;
console.log(username)
console.log(age)

//array
var mark:number[]=[52,33,90,84]
console.log(mark);

//tuples type
var player:[string,number,string]=["Hardik",33,"Rohit"]
console.log(player)

//enum types
enum purchase{
    apple=25,
    orange=35,
    tea=12,
    }
    console.log(purchase)

    //typesof
    function printvalue(value:string|number){
        if(typeof value==="string"){
            console.log("name",value.toUpperCase())

        }else{
            console.log("age",value*2)
        }
    }
    printvalue("sachin");
    printvalue(5)

    //types alias
    type carname=string;
    type caryear=number;

    type car1={
        name:carname;
        year:caryear;
}
const carname:carname="Lamborgini Urus"
const caryear:caryear=2025

const car2:car1={
    name:carname,
    year:caryear
}
console.log(car2)

//interface
interface square{
    height:number,
    width:number
}
const square1:square={
    height:25,
    width:15
}
console.log(square1)

//optional parameter
function add(x:number,y:number,z?:number){
    return x+y * (z || 3)
}
console.log(add(2,10))