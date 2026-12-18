
//*************************CallBack Function
 function Test(callback){
   console.log("Helllo");
    callback();
   }
   function print(){
    console.log("callling callback print function");
   }

Test(print);

/* Above is a small example of small callback concept */

//*********************function-Way 1
let add =function(x,y){
  let c=x+y;
  console.log(c);
}
add(10,20);

//function -Way 2

let Sub=(x,y)=>{
  let k=x-y;
  console.log(k);
}
Sub(20,10);

//*************************Below example is of call bey reference
let Student={
  name:'Aadu',
  age:3.5,
  class:'JKG',
  RoolNo:2
}

function printData(ABC){
  console.log(ABC.name);
  console.log(ABC.age);
}

printData(Student);

//**********************Destructing Concept

let employe={
  fname:'John',
  sname:'Leos',
  empNp:1309,
  city:'Norway'
};


function readValues({fname,sname}){
  console.log(fname,sname);
}
let{fname,sname}=employe;
readValues();


var l=0;

console.log(l);

var l=9;
 console.log(l);

//******IIFE Function->Immeditely Invoked Function */

let Sample=(()=>{
console.log("This is IIE Function");
}
)
();

function Test1(name:String,id?:number){
  console.log("User data is",name);
}
Test1('Sharu');

let arr1=[10,20,30];
console.log(arr1);

let arr2=[...arr1,70,80,90];
console.log(arr2);


let H=[...new Set([1,2,3])]
console.log(H);