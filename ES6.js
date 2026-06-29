let name="kumar";
const age=21;

console.log(`My name is ${name} and age is ${age} thats all`)

//promises
let wel=new Promise((resolve,reject)=>{
    let depend=false;
    if(depend){resolve("success");

    }

else{
    reject("task fail")}});
    wel
    .then(result=>console.log(result))
    .catch(error=>console.log(error));



    

