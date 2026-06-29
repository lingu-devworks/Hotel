var biodata={
    name:"kumar",
    age:21,
    city:"madurai",

    self:function(){
        console.log(`hello this is ${this.name}`)
    }
}
biodata.self()

//prototype
function person(name,age,city){
    this.name=name
    this.age=age
    this.city=city
}
person.prototype.greet=function(){
    console.log("hello"+this.name)
    console.log("My"+this.age)
    console.log("area"+this.city)
}
let user=new person("kumar",21,"madurai")
user.greet()


//clousers
function out(){
    let count=100;
    return function inner(){
        count ++
        console.log(count)
    }
}
let counter=out();
counter();
counter();
counter();
counter();
counter();
counter();
counter();
counter();
