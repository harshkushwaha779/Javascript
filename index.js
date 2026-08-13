//  variable ko kese bnate hai

// let name="harsh";
// let age=21;
// //  age=30;
//  if(true){
//     let age=25;}
// console.log(name,age);
// //const ke andar ek bar value assign krdi to vhi final hai!
// const pi=3.14; 
// // pi=3.15; //error
// console.log(pi);
// // old tarika!
// // var a=10;
// // var a=20;
// if(true){
//     var a=30; // bahar bhi scope rhta hai
// }
// console.log(a);
//data types

//primitive data types

//number,strings,boolean,undefined,null,bigint,,symbol

//1.number
// let a=10;
// let b=7.98;
// console.log(a,b)
// console.log(typeof b);

// //2.string
// let c="harsh";
// let d='kushwaha'; //you can use both double or single inverted comma
// console.log(c,d);
// console.log(typeof d)

// //3.boolean
// let login=true;
// let notlogin=false;
// console.log(login,notlogin);
// console.log(typeof notlogin)

// //4.undefined
 let user;  //if you not initialise  it gives you undefined
// console.log(user);  // ye program assign krta hai
// console.log(typeof user)

// //5.bigint
// let num=4536583841764n;
// console.log(num);
// console.log(typeof num)

// //6.null
// let weather=null;
// console.log(weather);  // ye user assign krta hai
// console.log(typeof weather); //# null-null ke type ko object bolta hai

// //7.symbol->used for creating unique things  
 //const id1 = symbol("id");
// // const id2 = symbol("id");    
// // console.log(id1,id2);
// // console.log(id1==id2);
//console.log(typeof id1);
// //non primitive data types

// //array,object,function

// //1.array
let arr=[10,20,'harsh',true];
console.log(arr);
console.log(typeof arr);  //array k bhi type object hi hota hai

// //2.object->creates meaning in key:value type
// let obj={
//     name:"harsh",
//     account:12312,
//     age:19,
//     category:'gen'
// }
// console.log(obj);
// console.log(typeof obj);

// //3.function
function add(){
    console.log("hello world");
}
add();
// //** js me function ko kisi variable me store kra skte hai!
let s=function add(){
    console.log("hello world")}
console.log(typeof s)