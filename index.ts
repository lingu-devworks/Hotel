//types alias
type personName=string;
type personAge=number;
type personDOB=number;
type personMobileNumber=number;
type personAddress=string;
type personPincode=number;

type person1={
    name:personName;
    age:personAge;
    DOB:personDOB;
    MobileNumber:personMobileNumber;
    Address:personAddress;
    Pincode:personPincode;
}

const personName:personName="KUMAR";
const personAge:personAge=21;
const personDOB:personDOB=22/12/2004;
const personMobileNumber:personMobileNumber=8072243264;
const personAddress:personAddress="Sowdamman Madaththu Street, Thonugal, Virudhunagar";
const personPincode:personPincode=626104;

const person2:person1={
    name:personName,
    age:personAge,
    DOB:personDOB,
    MobileNumber:personMobileNumber,
    Address:personAddress,
    Pincode:personPincode
}
console.log(person2)


//optional parameter
function sum(a:number,b:number,c:number,d?:number,e?:number){
    return a+b+c * (d || 2) + (e || 5)
     
}
console.log(sum(5,3,8))


//classes
class ben{
    private name:string;
    public constructor(name:string){
        this.name=name;
    }
    public getname():string{
        return this.name;
    }
}
const Ben1=new ben("kumar")
console.log(Ben1.getname())



//classes
class cricket{
    private name:string;
    private age:number;
    public constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }
    public getname():string{
        return this.name;

       }
       public player():number{
        return this.age;
       }
}
    const cricket1=new cricket("Hardik",33);
    console.log(cricket1.getname());
    const cricket2=new cricket("Hardik",33);
    console.log(cricket1.player());



    //Basic generic function
    function players<c>(value:c):c{
        return value;
    }
    console.log(players<string>("Hardik"));
    console.log(players(<number>(32)));
    console.log(players<string>("Virat"));
    console.log(players(<number>(37)));
    console.log(players<string>("Rohit"));
    console.log(players(<number>(38)));
    console.log(players<string>("Steyn"));
    console.log(players(<number>(42)));
    console.log(players<string>("Gayle"));
    console.log(players(<number>(46)));


    //generic interface
    interface box<z>{
        value:z;
    }
    const stringbox:box<string>={value:"Dravid"}
    const numberbox:box<number>={value:20208}
    const booleanbox:box<boolean>={value:false}
    const stringbox1:box<string>={value:"KL Rahul"}
    const numberbox1:box<number>={value:7800}
    const booleanbox1:box<boolean>={value:true}
    const stringbox2:box<string>={value:"Steve Smith"}
    const numberbox2:box<number>={value:16300}
    const booleanbox2:box<boolean>={value:true}
    const stringbox3:box<string>={value:"Joe Root"}
    const numberbox3:box<number>={value:20800}
    const booleanbox3:box<boolean>={value:true}

    

    console.log(stringbox,numberbox,booleanbox,stringbox1,numberbox1,booleanbox1,stringbox2,numberbox2,booleanbox2,stringbox3,numberbox3,booleanbox3)



    //namespace
    namespace maths{
        export function add(x:number,y:number):number{
            return x+y;
        }
        export function sub(x:number,y:number):number{
            return x-y;
        }
        export function mul(x:number,y:number):number{
            return x*y;
        }
        export function div(x:number,y:number):number{
            return x/y;
        }
        export function per(x:number,y:number):number{
            return x%y;
        }

    }
    let result1=maths.add(250,350);
    let result2=maths.sub(600,366);
    let result3=maths.mul(234,21);
    let result4=maths.div(4914,600);
    let result5=maths.per(8.19,57.1);
    console.log("Addition :",result1);
    console.log("subtraction :",result2);
    console.log("Multiplication :",result3);
    console.log("Division :",result4);
    console.log("Percentage :",result5);



    //conditional
    type avengers<z>=z extends number ? true:false;

    type load1=avengers<number>;
    type load2=avengers<string>;
    type load3=avengers<33>;

    let x:avengers<number>;
    let y:avengers<string>;

    const check=(value:unknown):boolean=>{
        return typeof value === "number" ? true:false;
    }
    console.log("name", check(33))
    console.log("name",check("Hardik"))
    console.log("name",check(45))


    //utility
    interface Person{
        id:number;
        name:string;
        email:string;
        age?:number;
    }

    //partial <T>
    type partialperson=Partial<Person>;
    const Person1:partialperson={
        name:"lingu"
    };
   console.log(Person1)

   //required <T>
   type requiredperson=Required<Person>
   const Person2:requiredperson={
    id:1,
    name:"lingu",
    email:"lingu@gmail.com",
    age:23
   }
   console.log(person2)

   //readoly <T>
   type readolyperson=Readonly<Person>
   const Person3:readolyperson={
    name:"lingu",
    email:"lingu@gmail.com",
    id:2
   }
   console.log(Person3)

   //pick <T>
   type pickperson=Pick<Person,"name" | "email">
   const person4:pickperson={
    name:"lingu",
    email:"lingu@gmail.com"
   }
   console.log(person4)

   //omit <T,B>
   type withoutperson=Omit<Person,"name" | "email">
   const person5:withoutperson={
    id:3,
    age:30
   }
   console.log(person5)


   //utility
   interface Player{
        name:string;
        age:number;
        country:string;
        runs?:number
    }

    //partial

    type partialplayer=Partial<Player>
    const player1:partialplayer={
        name:"Hardik",
        age:33
    }
    console.log(player1)

//required

type requiredplayer=Required<Player>
   const Player2:requiredplayer={
    country:"India",
    name:"Virat",
    runs:25000,
    age:36
   }
   console.log(Player2)

   //readonly

   type readolyplayer=Readonly<Player>
   const player3:readolyplayer={
    name:"Dale Steyn",
    country:"South Africa",
    age:42
   }
   console.log(player3)

   //pick

   type pickplayer=Pick<Player,"name" | "country">
   const player4:pickplayer={
    name:"Chris Gayle",
    country:"West Indies"
   }
   console.log(player4)

   //omit

    type withoutplayer=Omit<Player,"age" | "runs">
   const player5:withoutplayer={
    name:"Ricky Ponting",
    country:"Australia"
   }
   console.log(player5)

   




